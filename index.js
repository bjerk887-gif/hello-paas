require('http').createServer((q,s)=>{s.writeHead(200,{'Content-Type':'text/plain'});s.end('hello-paas ok')}).listen(process.env.PORT||3000,'0.0.0.0');
