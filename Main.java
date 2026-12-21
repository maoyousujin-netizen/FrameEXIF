package app.frame.exif;
import android.app.Activity;
import android.content.*;
import android.net.Uri;
import android.provider.MediaStore;
import android.webkit.*;
import java.io.*;

public class Main extends Activity {
    ValueCallback<Uri[]> pending;
    public void onCreate(android.os.Bundle bundle) {
        super.onCreate(bundle);
        WebView web = new WebView(this);
        web.setBackgroundColor(0xff0d0f14);
        getWindow().getDecorView().setBackgroundColor(0xff0d0f14);
        android.widget.FrameLayout root=new android.widget.FrameLayout(this); root.addView(web); setContentView(root);
        root.setOnApplyWindowInsetsListener(new android.view.View.OnApplyWindowInsetsListener(){ public android.view.WindowInsets onApplyWindowInsets(android.view.View view, android.view.WindowInsets insets){
            android.graphics.Insets bars = insets.getInsets(android.view.WindowInsets.Type.systemBars()
                | android.view.WindowInsets.Type.displayCutout() | android.view.WindowInsets.Type.ime());
            view.setPadding(bars.left,bars.top,bars.right,bars.bottom);
            return android.view.WindowInsets.CONSUMED; }
        });
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.setWebViewClient(new WebViewClient(){
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r){return true;}
        });
        web.setWebChromeClient(new WebChromeClient(){
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p){
                if(pending!=null) pending.onReceiveValue(null);
                pending=cb;
                Intent pick=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("image/*").putExtra(Intent.EXTRA_ALLOW_MULTIPLE,p.getMode()==FileChooserParams.MODE_OPEN_MULTIPLE);
                startActivityForResult(pick,1);
                return true;
            }
        });
        web.addJavascriptInterface(this,"Gallery");
        web.loadUrl("file:///android_asset/index.html");
    }
    protected void onActivityResult(int request,int result,Intent intent){
        super.onActivityResult(request,result,intent);
        if(pending==null) return;
        Uri[] images=null;
        if(result==RESULT_OK && intent!=null){
            ClipData clip=intent.getClipData();
            if(clip!=null){
                images=new Uri[clip.getItemCount()];
                for(int i=0;i<images.length;i++) images[i]=clip.getItemAt(i).getUri();
            } else if(intent.getData()!=null) images=new Uri[]{intent.getData()};
        }
        pending.onReceiveValue(images);
        pending=null;
    }
    @JavascriptInterface public boolean download(String url){
        try {
            Uri link=Uri.parse(url);
            if(!"https".equalsIgnoreCase(link.getScheme()) || link.getHost()==null || link.getUserInfo()!=null) return false;
            android.app.DownloadManager.Request request=new android.app.DownloadManager.Request(link);
            request.setTitle("影框 EXIF Pro 更新");
            request.setMimeType("application/vnd.android.package-archive");
            request.setNotificationVisibility(android.app.DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
            request.setDestinationInExternalPublicDir(android.os.Environment.DIRECTORY_DOWNLOADS,"FrameEXIF-"+System.currentTimeMillis()+".apk");
            getSystemService(android.app.DownloadManager.class).enqueue(request);
            return true;
        } catch(RuntimeException error){ return false; }
    }
    @JavascriptInterface public boolean save(String name,String mime,String data){
        ContentResolver resolver=getContentResolver();
        Uri uri=null;
        try {
            ContentValues values=new ContentValues();
            values.put("_display_name",new File(name).getName());
            values.put("mime_type",mime);
            values.put("relative_path","Pictures/EXIF Pro");
            values.put("is_pending",1);
            uri=resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI,values);
            try(OutputStream stream=resolver.openOutputStream(uri)){
                stream.write(android.util.Base64.decode(data,0));
            }
            values.clear();
            values.put("is_pending",0);
            if(resolver.update(uri,values,null,null)!=1) throw new IOException();
            return true;
        } catch(Exception error){
            if(uri!=null) resolver.delete(uri,null,null);
            return false;
        }
    }
}
