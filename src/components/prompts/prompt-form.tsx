'use client';

import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { createPromptAction } from '@/app/actions/prompt.actions';
import {
  CreatePromptDTO,
  createPromptSchema,
} from '@/core/application/prompts/create-prompt.dto';

import { CopyButton } from '../button-actions';
import { Button } from '../ui/button';
import { Form, FormField, FormItem, FormMessage } from '../ui/form';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';

export const PromptForm = () => {
  const router = useRouter();
  const form = useForm<CreatePromptDTO>({
    resolver: zodResolver(createPromptSchema),
    defaultValues: {
      title: '',
      content: '',
    },
  });

  const content = useWatch({
    control: form.control,
    name: 'content',
  });

  const submit = async (data: CreatePromptDTO) => {
    const result = await createPromptAction(data);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    router.refresh();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(submit)} className="space-y-6">
        <header className="flex flex-wrap gap-2 items-center mb-6 justify-end">
          <CopyButton content={content} />
          <Button type="submit" size="sm">
            Salvar
          </Button>
        </header>

        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <Controller
                name="title"
                control={form.control}
                render={() => (
                  <Input
                    placeholder="Título do prompt"
                    variant="transparent"
                    size="lg"
                    autoFocus
                    {...field}
                  />
                )}
              />
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <Controller
                name="content"
                control={form.control}
                render={() => (
                  <Textarea
                    placeholder="Digite o conteúdo do prompt..."
                    variant="transparent"
                    size="lg"
                    {...field}
                  />
                )}
              />
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
};
