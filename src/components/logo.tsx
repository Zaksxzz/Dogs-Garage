import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn('flex items-center', className)}
    >
      <Image
        src="https://res.cloudinary.com/dkhpquobp/image/upload/v1770170576/1c4df3aa-e948-440d-be56-1b8620480ac4.png"
        alt="Dogs Garage Logo"
        width={75}
        height={20}
        priority
      />
    </Link>
  );
}
