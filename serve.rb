require 'socket'
require 'uri'

PORT = 8080
DOCROOT = File.dirname(File.expand_path(__FILE__))

MIME = {
  '.html' => 'text/html',
  '.css'  => 'text/css',
  '.js'   => 'application/javascript',
  '.json' => 'application/json',
  '.png'  => 'image/png',
  '.jpg'  => 'image/jpeg',
  '.svg'  => 'image/svg+xml',
  '.ico'  => 'image/x-icon',
}

server = TCPServer.new('0.0.0.0', PORT)
$stderr.puts "Serving on http://localhost:#{PORT}"

loop do
  client = server.accept
  begin
    request = client.gets
    next unless request
    method, path, _ = request.split(' ')
    path = URI.decode_www_form_component(path || '/')
    path = '/index.html' if path == '/'
    filepath = File.join(DOCROOT, path)

    if File.exist?(filepath) && !File.directory?(filepath)
      ext = File.extname(filepath)
      ct = MIME[ext] || 'application/octet-stream'
      body = File.binread(filepath)
      client.print "HTTP/1.1 200 OK\r\nContent-Type: #{ct}\r\nContent-Length: #{body.bytesize}\r\nConnection: close\r\n\r\n"
      client.print body
    else
      msg = "Not Found"
      client.print "HTTP/1.1 404 Not Found\r\nContent-Type: text/plain\r\nContent-Length: #{msg.bytesize}\r\nConnection: close\r\n\r\n#{msg}"
    end
  rescue => e
    $stderr.puts e.message
  ensure
    client.close
  end
end
