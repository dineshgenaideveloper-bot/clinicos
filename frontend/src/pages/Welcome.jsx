import React from 'react';

export default function Welcome() {
  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          textAlign: 'center',
          background: '#fff',
          padding: 40,
          borderRadius: 16,
          border: '1px solid #e5e7eb',
          width: 500,
          maxWidth: '100%',
        }}
      >
        <h1
          style={{
            fontSize: 32,
            marginBottom: 10,
            color: 'var(--primary)',
          }}
        >
          Welcome to ClinicOS
        </h1>

        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: 15,
            lineHeight: 1.6,
          }}
        >
          Your account is active.
          <br />
          Please contact administrator to enable feature access.
        </p>
      </div>
    </div>
  );
}