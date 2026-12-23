"""Local research prototype; no audio persistence or clinical inference."""
from http.server import HTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import subprocess, json, os
ROOT = Path(__file__).resolve().parent
ENGINE = Path(os.environ["OBA_ENGINE"]).resolve()
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory=str(ROOT),**kwargs)
    def setup(self):
        super().setup()
        self.connection.settimeout(10)
    def do_POST(self):
        if self.path != "/api/analyze":
            self.send_error(404); return
        if self.headers.get("Origin") != "http://" + self.headers.get("Host","") or self.headers.get("Host") not in ("127.0.0.1:18762","localhost:18762"):
            self.send_error(403); return
        try:
            n=int(self.headers.get("Content-Length","0"))
            rate=int(self.headers.get("X-Sample-Rate","0"))
            if not 1024<=n<=1048576 or n%4 or not 8000<=rate<=192000:
                raise ValueError()
            data=self.rfile.read(n)
            if len(data)!=n: raise ValueError()
            p=subprocess.run([str(ENGINE),str(rate)],input=data,capture_output=True,timeout=5,check=True)
            result=json.loads(p.stdout)
        except (ValueError, OSError, subprocess.SubprocessError):
            self.send_error(400,"Invalid or unsupported research sample"); return
        body=json.dumps(result,allow_nan=False).encode()
        self.send_response(200)
        self.send_header("Content-Type","application/json")
        self.send_header("Cache-Control","no-store")
        self.send_header("Content-Length",str(len(body)))
        self.end_headers(); self.wfile.write(body)
if __name__=="__main__":
    HTTPServer(("127.0.0.1",18762),Handler).serve_forever()
