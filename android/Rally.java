package com.nuentoter.timberline;

import android.app.Activity;
import android.content.*;
import android.graphics.Color;
import android.net.Uri;
import android.os.*;
import android.provider.MediaStore;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import java.nio.charset.StandardCharsets;

public final class Rally extends Activity {
    private static final String HOME = "file:///android_asset/index.html";
    private static final int SAVE = 17;
    private static volatile byte[] pending;
    private WebView game;
    private boolean ready;
    private SharedPreferences prefs;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        prefs = getSharedPreferences("launch", MODE_PRIVATE);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        getWindow().getDecorView().setSystemUiVisibility(5894);
        if (prefs.getBoolean("starting",false)) {
            recover("Startup was interrupted. Try compatibility mode.");
        } else {
            status("Loading Timberline 3.1.4");
            getWindow().getDecorView().post(() -> launch(prefs.getBoolean("compat",false)));
        }
    }

    private TextView status(String message) {
        TextView v = new TextView(this);
        v.setGravity(Gravity.CENTER);
        v.setTextColor(Color.WHITE);
        v.setBackgroundColor(0xff0c111c);
        v.setTextSize(18);
        v.setText(message);
        setContentView(v);
        return v;
    }

    private void releaseGame() {
        WebView w=game;
        game=null;
        if(w!=null){
            if(w.getParent() instanceof ViewGroup)((ViewGroup)w.getParent()).removeView(w);
            w.destroy();
        }
    }

    private void recover(String error) {
        ready=false;
        prefs.edit().putBoolean("starting",false).apply();
        releaseGame();
        LinearLayout panel=new LinearLayout(this);
        panel.setOrientation(LinearLayout.VERTICAL);
        panel.setGravity(Gravity.CENTER);
        panel.setBackgroundColor(0xff0c111c);
        TextView text=new TextView(this);
        text.setTextColor(Color.WHITE);text.setGravity(Gravity.CENTER);
        text.setTextSize(16);text.setMaxLines(5);
        text.setText("TIMBERLINE   /   3.1.4\n"+error);
        panel.addView(text);
        Button compat=new Button(this);compat.setText("Compatibility mode");
        compat.setOnClickListener(v->launch(true));panel.addView(compat);
        Button retry=new Button(this);retry.setText("Retry normal launch");
        retry.setOnClickListener(v->launch(false));panel.addView(retry);
        Button copy=new Button(this);copy.setText("Copy error");
        copy.setOnClickListener(v->((ClipboardManager)getSystemService(CLIPBOARD_SERVICE))
            .setPrimaryClip(ClipData.newPlainText("Timberline",text.getText())));
        panel.addView(copy);
        setContentView(panel);
    }

    private void launch(boolean compat) {
        if(isFinishing()||isDestroyed())return;
        ready=false;
        prefs.edit().putBoolean("starting",true).commit();
        try {
            final WebView w=new WebView(this);
            game=w;
            w.setBackgroundColor(0xff0c111c);
            if(compat)w.setLayerType(View.LAYER_TYPE_SOFTWARE,null);
            WebSettings s=w.getSettings();
            s.setJavaScriptEnabled(true);
            s.setDomStorageEnabled(true);
            s.setAllowFileAccess(true);
            s.setBlockNetworkLoads(true);
            w.setWebViewClient(new WebViewClient(){
                @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req){
                    return !HOME.equals(req.getUrl().toString());
                }
                @Override public boolean onRenderProcessGone(WebView view,RenderProcessGoneDetail detail) {
                    if(view==game)recover(detail.didCrash()?"WebView renderer stopped.":"Android reclaimed the renderer.");
                    return true;
                }
            });
            w.addJavascriptInterface(new Bridge(w,compat),"Timberline");
            setContentView(w);
            w.loadUrl(HOME+(compat?"#compat":""));
            w.postDelayed(()->{if(game==w&&!ready)recover("No first frame after 15 seconds.");},15000);
        } catch(RuntimeException | LinkageError e){
            recover("Android startup / "+e.toString());
        }
    }

    public final class Bridge {
        final WebView owner; final boolean compat;
        Bridge(WebView view,boolean mode){owner=view;compat=mode;}
        @JavascriptInterface public void firstFrame(){
            runOnUiThread(()->{
                if(game!=owner)return;
                ready=true;
                prefs.edit().putBoolean("starting",false).putBoolean("compat",compat).apply();
            });
        }
        @JavascriptInterface public void failed(String msg){
            runOnUiThread(()->{if(game==owner)recover("Game / "+msg);});
        }
        @JavascriptInterface public boolean saveDownloads(String report){
            if(Build.VERSION.SDK_INT<29||report==null||report.isEmpty())return false;
            ContentResolver r=getContentResolver();
            Uri file=null;
            boolean done=false;
            try{
                ContentValues meta=new ContentValues();
                meta.put("_display_name","Timberline-Handling-"+System.currentTimeMillis()+".txt");
                meta.put("mime_type","text/plain");meta.put("is_pending",1);
                file=r.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI,meta);
                if(file==null||!writeChecked(file,report.getBytes(StandardCharsets.UTF_8)))return false;
                meta.clear();meta.put("is_pending",0);
                done=r.update(file,meta,null,null)==1;
                return done;
            }catch(Exception e){return false;}
            finally{if(file!=null&&!done)try{r.delete(file,null,null);}catch(Exception ignored){}}
        }
        @JavascriptInterface public void saveReport(String report){
            if(report==null||report.isEmpty())return;
            pending=report.getBytes(StandardCharsets.UTF_8);
            runOnUiThread(()->{
                try{
                    startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT)
                        .setType("text/plain").addCategory(Intent.CATEGORY_OPENABLE)
                        .putExtra(Intent.EXTRA_TITLE,"Timberline-Handling.txt"),SAVE);
                }catch(RuntimeException e){pending=null;toast("Picker unavailable. Use Copy Summary.");}
            });
        }
    }
    private boolean writeChecked(Uri file,byte[] bytes)throws IOException{
        if(file==null||bytes.length==0)return false;
        try(OutputStream o=getContentResolver().openOutputStream(file,"wt")){
            if(o==null)return false;
            o.write(bytes);
        }
        try(InputStream input=getContentResolver().openInputStream(file)){
            if(input==null)return false;
            byte[] buf=new byte[16384];
            int pos=0,n;
            while((n=input.read(buf))>0){
                if(n>bytes.length-pos)return false;
                for(int i=0;i<n;i++)if(buf[i]!=bytes[pos++])return false;
            }
            return n<0&&pos==bytes.length;
        }
    }
    private void toast(String s){Toast.makeText(this,s,Toast.LENGTH_LONG).show();}
    @Override protected void onActivityResult(int req,int result,Intent data){
        super.onActivityResult(req,result,data);
        if(req!=SAVE)return;
        byte[] b=pending;pending=null;
        if(result!=RESULT_OK)return;
        if(b==null||data==null){toast("Report expired. Record again.");return;}
        Uri file=data.getData();
        new Thread(()->{
            try{
                boolean ok=writeChecked(file,b);
                runOnUiThread(()->toast(ok?"Report verified. Ready to upload.":"File mismatch. Use Copy Summary."));
            }catch(Exception e){runOnUiThread(()->toast("Save failed / "+e.getClass().getSimpleName()));}
        }).start();
    }
    @Override protected void onDestroy(){releaseGame();super.onDestroy();}
}
