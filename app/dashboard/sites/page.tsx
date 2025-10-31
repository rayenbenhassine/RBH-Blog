import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { prisma } from '@/lib/prisma';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';
import { FileIcon, PlusCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import DefaultImage from '@/public/defaultImage.png';

async function getSites(userId: string) {
  const sites = await prisma.site.findMany({
    where: {
      userId: userId,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
  return sites;
}

export default async function SitesPage() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  if (!user) {
    redirect('/api/auth/login');
  }
  const sites = await getSites(user.id);

  return (
    <>
      <div className='flex w-full justify-end'>
        <Button asChild>
          <Link href='/dashboard/sites/new'>
            <PlusCircle className='size-4' /> Create site
          </Link>
        </Button>
      </div>
      {sites === undefined || sites.length === 0 ? (
        <div className='animate-in fade-in-50 flex flex-col items-center justify-center rounded-md border border-dashed p-8 text-center'>
          <div className='bg-primary/10 flex size-20 items-center justify-center rounded-full'>
            <FileIcon className='text-primary size-10' />
          </div>
          <h2 className='mt-6 text-xl font-semibold'>
            You don't have any sites created
          </h2>
          <p className='mt+2 text-muted-foreground max-w- mx-auto mb-8 text-center text-sm leading-6'>
            You currently don't have any site. Please create some so that you
            can see them here
          </p>
          <Button asChild>
            <Link href='/dashboard/sites/new'>
              <PlusCircle className='size-4' /> Create site
            </Link>
          </Button>
        </div>
      ) : (
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10'>
          {sites.map((site) => {
            return (
              <Card key={site.id}>
                <Image
                  src={site.imageUrl ?? DefaultImage}
                  alt={site.name}
                  className='h-[200px] w-full rounded-t-lg object-cover'
                  width={400}
                  height={200}
                />
                <CardHeader>
                  <CardTitle>{site.name}</CardTitle>
                  <CardDescription>{site.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button asChild>
                    <Link href={`/dashboard/sites/${site.id}`}>
                      View articles
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}
