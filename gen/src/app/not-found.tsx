import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 | Page Not Found — MavericksAI',
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white gap-8 px-4 py-12">
      <img
        src="https://res.cloudinary.com/dqi7g7lky/image/upload/v1798547284/MavericksAI-Global-GRC-and-Legal-AI-Platform-12-29-2026_04_27_AM_z8ifm6.png"
        alt="MavericksAI"
        className="max-w-[700px] w-full h-auto object-contain"
        loading="eager"
        decoding="async"
      />
      <div className="text-center space-y-4">
        <h1 className="text-7xl font-bold tracking-tight">404</h1>
        <p className="text-lg">This page could not be found.</p>
      </div>
    </div>
  );
}
