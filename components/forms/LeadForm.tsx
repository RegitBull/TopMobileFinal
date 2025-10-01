"use client"

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CircleCheck as CheckCircle, Loader as Loader2 } from 'lucide-react';

const b2cSchema = z.object({
  name: z.string().min(2, 'Name muss mindestens 2 Zeichen lang sein'),
  email: z.string().email('Bitte geben Sie eine gültige E-Mail-Adresse ein'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Nachricht muss mindestens 10 Zeichen lang sein'),
  honeypot: z.string().max(0).optional(),
  isB2B: z.literal(false).optional(),
});

const b2bSchema = z.object({
  name: z.string().min(2, 'Name muss mindestens 2 Zeichen lang sein'),
  email: z.string().email('Bitte geben Sie eine gültige E-Mail-Adresse ein'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Nachricht muss mindestens 10 Zeichen lang sein'),
  honeypot: z.string().max(0).optional(),
  isB2B: z.literal(true),
  company: z.string().min(2, 'Firmenname erforderlich'),
  vatId: z.string().optional(),
  teamSize: z.string().optional(),
});

type B2CFormData = z.infer<typeof b2cSchema>;
type B2BFormData = z.infer<typeof b2bSchema>;
type FormData = B2CFormData | B2BFormData;

type LeadFormProps = {
  type?: 'b2c' | 'b2b';
  className?: string;
};

export function LeadForm({ type = 'b2c', className = '' }: LeadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const schema = type === 'b2b' ? b2bSchema : b2cSchema;
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      isB2B: type === 'b2b',
      honeypot: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error('Konfigurationsfehler');
      }

      const apiUrl = `${supabaseUrl}/functions/v1/submit-lead`;

      const leadData = {
        name: data.name,
        email: data.email,
        phone: data.phone || '',
        company: type === 'b2b' && 'company' in data ? data.company : undefined,
        message: data.message,
        type: type,
      };

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify(leadData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Fehler beim Senden der Anfrage');
      }

      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      console.error('Lead submission error:', err);
      setError('Es ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut oder rufen Sie uns direkt an: 089 44429184');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className={`rounded-2xl border-2 border-green-500 bg-green-50 p-8 text-center ${className}`}>
        <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
        <h3 className="text-2xl font-semibold mb-2">Vielen Dank!</h3>
        <p className="text-muted-foreground">
          Ihre Anfrage wurde erfolgreich übermittelt. Wir melden uns in Kürze bei Ihnen.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={`space-y-6 ${className}`}>
      <input
        type="text"
        {...register('honeypot')}
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
      />

      <div>
        <Label htmlFor="name">Name *</Label>
        <Input
          id="name"
          {...register('name')}
          placeholder="Ihr vollständiger Name"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name.message as string}</p>
        )}
      </div>

      <div>
        <Label htmlFor="email">E-Mail *</Label>
        <Input
          id="email"
          type="email"
          {...register('email')}
          placeholder="ihre.email@beispiel.de"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message as string}</p>
        )}
      </div>

      <div>
        <Label htmlFor="phone">Telefon (optional)</Label>
        <Input
          id="phone"
          type="tel"
          {...register('phone')}
          placeholder="+49 89 ..."
        />
      </div>

      {type === 'b2b' && (
        <>
          <div>
            <Label htmlFor="company">Firma *</Label>
            <Input
              id="company"
              {...register('company')}
              placeholder="Ihr Firmenname"
            />
            {'company' in errors && errors.company && (
              <p className="mt-1 text-sm text-red-600">{errors.company.message as string}</p>
            )}
          </div>

          <div>
            <Label htmlFor="teamSize">Teamgröße (optional)</Label>
            <Input
              id="teamSize"
              {...register('teamSize')}
              placeholder="z.B. 10-50 Mitarbeiter"
            />
          </div>

          <div>
            <Label htmlFor="vatId">USt-IdNr. (optional)</Label>
            <Input
              id="vatId"
              {...register('vatId')}
              placeholder="DE123456789"
            />
          </div>
        </>
      )}

      <div>
        <Label htmlFor="message">Ihre Nachricht *</Label>
        <Textarea
          id="message"
          {...register('message')}
          placeholder="Beschreiben Sie kurz Ihr Anliegen..."
          rows={5}
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-600">{errors.message.message as string}</p>
        )}
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="text-sm text-muted-foreground leading-relaxed">
        Mit dem Absenden stimmen Sie der Verarbeitung Ihrer Daten gemäß unserer{' '}
        <a href="/datenschutz" className="text-brand-accent hover:underline">
          Datenschutzerklärung
        </a>{' '}
        zu. Wir melden uns werktags in der Regel innerhalb von 24 Stunden bei Ihnen.
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Wird gesendet...
          </>
        ) : (
          'Anfrage absenden'
        )}
      </Button>
    </form>
  );
}
