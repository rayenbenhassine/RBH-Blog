import { Button } from '@/components/ui/button';
import { Book, PlusCircle, Settings } from 'lucide-react';
import Link from 'next/link';

export default function ArticlesPage() {
  return (
    <>
      <div className='flex w-full justify-end gap-x-4'>
        <Button asChild variant='secondary'>
          <Link href='#'>
            <Book className='size-4' />
            View blog
          </Link>
        </Button>
        <Button asChild variant='secondary'>
          <Link href='#'>
            <Settings className='size-4' />
            Settings
          </Link>
        </Button>
        <Button asChild>
          <Link href='#'>
            <PlusCircle className='size-4' />
            Create Article
          </Link>
        </Button>
      </div>
    </>
  );
}
