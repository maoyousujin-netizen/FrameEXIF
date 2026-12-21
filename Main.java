package app.frame.exif;
import android.app.Activity;
import android.content.*;
import android.net.Uri;
import android.provider.MediaStore;
import android.webkit.*;
import java.io.*;
import org.json.*;
import android.content.pm.*;

public class Main extends Activity {
    ValueCallback<Uri[]> pending;
    public void onCreate(android.os.Bundle bundle) {
        super.onCreate(bundle);
        web = new WebView(this);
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
    WebView web;
    volatile boolean busy;
    volatile boolean waiting;
    static final Uri APK=Uri.parse("content://app.frame.exif.update/update.apk");
    static File apk(Context c){return new File(c.getCacheDir(),"update.apk");}
    public static class UpdateProvider extends ContentProvider{
        public boolean onCreate(){return true;}
        public String getType(Uri u){return "application/vnd.android.package-archive";}
        public android.os.ParcelFileDescriptor openFile(Uri u,String mode)throws FileNotFoundException{
            if(!APK.equals(u)||!"r".equals(mode))throw new FileNotFoundException();
            return android.os.ParcelFileDescriptor.open(apk(getContext()),android.os.ParcelFileDescriptor.MODE_READ_ONLY);
        }
        public android.database.Cursor query(Uri u,String[] p,String a,String[] b,String s){
            if(!APK.equals(u))return null;
            android.database.MatrixCursor m=new android.database.MatrixCursor(new String[]{"_display_name","_size"});
            m.addRow(new Object[]{"FrameEXIF.apk",apk(getContext()).length()});return m;
        }
        public Uri insert(Uri u,ContentValues v){throw new UnsupportedOperationException();}
        public int delete(Uri u,String s,String[] a){return 0;}
        public int update(Uri u,ContentValues v,String s,String[] a){return 0;}
    }
    void tell(final String state,final String text,final String version){
        runOnUiThread(new Runnable(){public void run(){
            if(!isDestroyed())web.evaluateJavascript("window.updateResult("+JSONObject.quote(state)+","+JSONObject.quote(text)+","+JSONObject.quote(version)+")",null);
        }});
    }
    void installUpdate(){
        try{
            if(!getPackageManager().canRequestPackageInstalls()){
                waiting=true;
                tell("retry","请允许安装此来源的应用，返回后继续安装。","");
                startActivity(new Intent(android.provider.Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,Uri.parse("package:"+getPackageName())));
                return;
            }
            tell("retry","已交给系统安装，请确认。若已取消，可重新安装。","");
            startActivity(new Intent(Intent.ACTION_VIEW).setDataAndType(APK,"application/vnd.android.package-archive").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));
        }catch(Exception e){waiting=false;tell("error","未能打开系统安装器，请检查安装权限。","");}
    }
    protected void onResume(){
        super.onResume();
        if(waiting){waiting=false;if(getPackageManager().canRequestPackageInstalls())installUpdate();}
    }
    java.net.HttpURLConnection connect(String url)throws Exception{
        for(int i=0;i<5;i++){
            java.net.URL u=new java.net.URL(url);
            if(!u.getProtocol().equals("https")||!u.getHost().matches("api[.]github[.]com|github[.]com|release-assets[.]githubusercontent[.]com|objects[.]githubusercontent[.]com"))throw new IOException();
            java.net.HttpURLConnection c=(java.net.HttpURLConnection)u.openConnection();
            c.setInstanceFollowRedirects(false);c.setConnectTimeout(15000);c.setReadTimeout(30000);c.setUseCaches(false);
            c.setRequestProperty("User-Agent","FrameEXIF");
            int status=c.getResponseCode();if(status==200)return c;
            url=c.getHeaderField("Location");c.disconnect();if(status<300||status>=400||url==null)throw new IOException();
        }
        throw new IOException();
    }
    @JavascriptInterface public synchronized void checkUpdate(final String requested){
        if(busy)return;busy=true;
        new Thread(new Runnable(){public void run(){
          try{
            String repo="maoyousujin-netizen/FrameEXIF";
            ByteArrayOutputStream out=new ByteArrayOutputStream();
            byte[] buf=new byte[32768];int n;
            try(InputStream in=connect("https://api.github.com/repos/"+repo+"/releases/latest").getInputStream()){
                while((n=in.read(buf))!=-1){out.write(buf,0,n);if(out.size()>2000000)throw new IOException();}
            }
            JSONObject r=new JSONObject(out.toString("UTF-8"));
            String v=r.getString("tag_name");
            if(!v.matches("v[0-9]{1,5}([.][0-9]{1,5}){2}")||r.optBoolean("prerelease")||r.optBoolean("draft"))throw new IOException();
            PackageManager pm=getPackageManager();
            PackageInfo me=pm.getPackageInfo(getPackageName(),PackageManager.GET_SIGNING_CERTIFICATES);
            String[] a=v.substring(1).split("[.]"),b=me.versionName.split("[.]");int diff=0;
            for(int i=0;i<3&&diff==0;i++)diff=Integer.parseInt(a[i])-Integer.parseInt(b[i]);
            if(diff<=0){tell("ok","已是最新版本。","");return;}
            String name="FrameEXIF-"+v.substring(1)+".apk";
            JSONArray list=r.getJSONArray("assets");JSONObject asset=null;
            for(int i=0;i<list.length();i++)if(list.getJSONObject(i).getString("name").equals(name))asset=list.getJSONObject(i);
            if(asset==null){tell("error","新版尚未提供安卓安装包。","");return;}
            if(!requested.equals(v)){tell("new",r.optString("body",""),v);return;}
            long size=asset.getLong("size");if(size<=0||size>300000000)throw new IOException();
            java.security.MessageDigest md=java.security.MessageDigest.getInstance("SHA-256");
            File tmp=new File(getCacheDir(),"update.part");
            try(InputStream in=connect("https://github.com/"+repo+"/releases/download/"+v+"/"+name).getInputStream();FileOutputStream f=new FileOutputStream(tmp)){
                long count=0,last=-1;
                while((n=in.read(buf))!=-1){count+=n;if(count>size)throw new IOException();md.update(buf,0,n);f.write(buf,0,n);
                    long pct=count*100/size;if(pct!=last){tell("progress","正在下载 "+pct+"%","");last=pct;}}
                if(count!=size)throw new IOException();
            }
            String hash="sha256:"+String.format("%064x",new java.math.BigInteger(1,md.digest()));
            if(!hash.equals(asset.getString("digest"))||!tmp.renameTo(apk(Main.this)))throw new IOException();
            PackageInfo next=pm.getPackageArchiveInfo(apk(Main.this).getPath(),PackageManager.GET_SIGNING_CERTIFICATES);
            if(next==null||!getPackageName().equals(next.packageName)||!v.equals("v"+next.versionName)||next.getLongVersionCode()<=me.getLongVersionCode()||!java.util.Arrays.equals(me.signingInfo.getApkContentsSigners(),next.signingInfo.getApkContentsSigners())){
                apk(Main.this).delete();tell("error","安装包身份或版本不匹配，已停止安装。","");return;
            }
            runOnUiThread(new Runnable(){public void run(){if(!isDestroyed())installUpdate();}});
          }catch(Exception e){tell("error","更新失败，请检查 GitHub 连接、存储空间或安装包完整性。","");}
          finally{busy=false;}
        }}).start();
    }
}
