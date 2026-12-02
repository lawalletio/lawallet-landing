"use client";

export const Footer = () => (
  <footer className='py-10 border-t border-white/[0.04]'>
    <div className='max-w-6xl mx-auto px-4'>
      <div className='flex flex-col sm:flex-row items-center justify-between gap-6'>
        <div className='flex items-center gap-3'>
          <img
            src='/logos/lawallet.svg'
            alt='LaWallet'
            className='h-5 w-auto opacity-40'
          />
        </div>

        <div className='flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/20 font-mono'>
          <a
            href='https://docs.lawallet.io'
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-lw-gold transition-colors duration-300'
          >
            Docs
          </a>
          <a
            href='https://github.com/lawalletio/lawallet-nwc'
            target='_blank'
            className='hover:text-lw-gold transition-colors duration-300'
          >
            GitHub
          </a>
          <a
            href='https://x.com/lawalletok'
            target='_blank'
            className='hover:text-lw-gold transition-colors duration-300'
          >
            Twitter
          </a>
          <a
            href='https://opensats.org'
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-lw-gold transition-colors duration-300'
          >
            OpenSats
          </a>
          <a
            href='/android'
            className='hover:text-lw-gold transition-colors duration-300'
          >
            Android
          </a>
          <a
            href='/download'
            className='hover:text-lw-gold transition-colors duration-300'
          >
            Download
          </a>
          <a
            href='/legal'
            className='hover:text-lw-gold transition-colors duration-300'
          >
            Terms &amp; Privacy
          </a>
        </div>

        <p className='text-xs text-white/15 font-mono'>
          &copy; {new Date().getFullYear()} LaWallet — Open source, forever.
        </p>
      </div>
    </div>
  </footer>
);
