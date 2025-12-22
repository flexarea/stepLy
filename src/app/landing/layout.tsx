
import * as React from 'react';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='flex-1 flex flex-col items-center bg-white'>
      {children}
    </div>
  );
}
