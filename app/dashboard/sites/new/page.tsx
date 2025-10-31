'use client';
import { CreateSiteAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { siteSchema } from '@/lib/zodSchemas';
import { useForm } from '@conform-to/react';
import { parseWithZod } from '@conform-to/zod';
import { useActionState } from 'react';

export default function newSitePage() {
  const [lastResult, action] = useActionState(CreateSiteAction, undefined);
  const [form, fields] = useForm({
    lastResult,
    onValidate({ formData }) {
      const submission = parseWithZod(formData, { schema: siteSchema });
      return submission;
    },
    shouldValidate: 'onBlur',
    shouldRevalidate: 'onInput',
  });
  return (
    <div className='flex flex-1 flex-col items-center'>
      <Card className='w-full max-w-[450px]'>
        <CardHeader>
          <CardTitle>Create Site</CardTitle>
          <CardDescription>
            Create your site here. CLick the button below
          </CardDescription>
        </CardHeader>
        <form id={form.id} onSubmit={form.onSubmit} action={action}>
          <CardContent>
            <div className='flex flex-col gap-y-6'>
              <div className='flex flex-col gap-2'>
                <Label>Site Name</Label>
                <Input
                  placeholder='Site name'
                  name={fields.name.name}
                  key={fields.name.key}
                  defaultValue={fields.name.initialValue}
                />
                <p className='text-sm text-red-500'>{fields.name.errors}</p>
              </div>
              <div className='flex flex-col gap-2'>
                <Label>Subdirectory</Label>
                <Input
                  placeholder='Subdirectory'
                  name={fields.subdirectory.name}
                  key={fields.subdirectory.key}
                  defaultValue={fields.subdirectory.initialValue}
                />
                <p className='text-sm text-red-500'>
                  {fields.subdirectory.errors}
                </p>
              </div>
              <div className='flex flex-col gap-2'>
                <Label>Description</Label>
                <Textarea
                  placeholder='Small description for your site'
                  name={fields.description.name}
                  key={fields.description.key}
                  defaultValue={fields.description.initialValue}
                ></Textarea>
                <p className='text-sm text-red-500'>
                  {fields.description.errors}
                </p>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button>Submit</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
