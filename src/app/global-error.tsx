'use client'; 

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  return (
    <html>
      <body style={{ padding: '50px', backgroundColor: '#222', color: '#ff6b6b', fontFamily: 'monospace' }}>
        <h2>🚨 GLOBAL CRASH REPORT 🚨</h2>
        <p><strong>Message:</strong> {error.message}</p>
        <hr style={{ borderColor: '#444', margin: '20px 0' }} />
        <pre style={{ whiteSpace: 'pre-wrap', fontSize: '14px', background: '#111', padding: '20px', borderRadius: '8px' }}>
          {error.stack}
        </pre>
      </body>
    </html>
  );
}