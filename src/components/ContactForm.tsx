import {useState, type FormEvent} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {useSmoothTyping} from '../hooks/useSmoothTyping';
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

  const nameRef = useSmoothTyping<HTMLInputElement>(name);
  const emailRef = useSmoothTyping<HTMLInputElement>(email);
  const messageRef = useSmoothTyping<HTMLTextAreaElement>(message);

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
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      autoComplete="off"
      noValidate>
      <TextInput
        ref={nameRef}
        containerClassName="contact-form__field contact-form__field--name"
        controlClassName="smooth-typing-control"
        label="Name"
        placeholder=" Your Name"
        value={name}
        onChange={value => {
          setName(value);
          clearError('name');
        }}
        htmlName="contact-name"
        autoComplete="off"
        data-bwignore="true"
        status={
          errors.name
            ? {type: 'error', message: errors.name}
            : undefined
        }
        statusVariant="detached"
      />

      <TextInput
        ref={emailRef}
        containerClassName="contact-form__field contact-form__field--email"
        controlClassName="smooth-typing-control"
        label="Email"
        type="text"
        inputMode="email"
        autoCapitalize="none"
        hasAutoCorrect={false}
        placeholder=" your@email.com"
        value={email}
        onChange={value => {
          setEmail(value);
          clearError('email');
        }}
        htmlName="contact-email"
        autoComplete="off"
        data-bwignore="true"
        status={
          errors.email
            ? {type: 'error', message: errors.email}
            : undefined
        }
        statusVariant="detached"
      />

      <TextArea
        ref={messageRef}
        containerClassName="contact-form__field contact-form__field--message"
        controlClassName="smooth-typing-control"
        label="Message"
        placeholder=" Message"
        value={message}
        onChange={value => {
          setMessage(value);
          clearError('message');
        }}
        htmlName="contact-message"
        autoComplete="off"
        data-bwignore="true"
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
