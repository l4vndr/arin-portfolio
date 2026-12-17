import {useState, type FormEvent} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {profile} from '../data/site';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSent, setIsSent] = useState(false);

  function clearError(field: keyof FormErrors) {
    setErrors(current => {
      if (!current[field]) return current;
      return {...current, [field]: undefined};
    });
    if (isSent) setIsSent(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) {
      nextErrors.message = 'Please write a short message.';
    }

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      setIsSent(false);
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${name.trim()}`,
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setIsSent(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <TextInput
        containerClassName="contact-form__field contact-form__field--name"
        controlClassName="contact-form__control"
        label="Name"
        placeholder="Your Name"
        value={name}
        onChange={value => {
          setName(value);
          clearError('name');
        }}
        htmlName="name"
        autoComplete="name"
        width="100%"
        status={
          errors.name
            ? {type: 'error', message: errors.name}
            : undefined
        }
        statusVariant="detached"
      />

      <TextInput
        containerClassName="contact-form__field contact-form__field--email"
        controlClassName="contact-form__control"
        label="Email"
        type="email"
        placeholder="Your@email.com"
        value={email}
        onChange={value => {
          setEmail(value);
          clearError('email');
        }}
        htmlName="email"
        autoComplete="email"
        width="100%"
        status={
          errors.email
            ? {type: 'error', message: errors.email}
            : undefined
        }
        statusVariant="detached"
      />

      <TextArea
        containerClassName="contact-form__field contact-form__field--message"
        controlClassName="contact-form__control contact-form__control--message"
        label="Message"
        placeholder="Message"
        value={message}
        onChange={value => {
          setMessage(value);
          clearError('message');
        }}
        htmlName="message"
        rows={5}
        width="100%"
        status={
          errors.message
            ? {type: 'error', message: errors.message}
            : undefined
        }
        statusVariant="detached"
      />

      <Button
        className="contact-form__submit"
        type="submit"
        variant="primary"
        label="Submit"
        width="100%"
      />

      <Text
        as="p"
        className="contact-form__status"
        role="status"
        aria-live="polite">
        {isSent ? (
          <>
            Thanks! Your email app should open with your message ready to
            send. If it doesn&apos;t, reach me at{' '}
            <a className="text-link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            .
          </>
        ) : (
          ''
        )}
      </Text>
    </form>
  );
}
