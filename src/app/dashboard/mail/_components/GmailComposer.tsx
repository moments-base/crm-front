"use client";

import {
  createContext,
  FormEvent,
  MouseEvent,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { GmailSendRequest } from "@/types/mail";
import {
  getGmailMessageErrorMessage,
  sendGmailMessage,
} from "../_lib/gmailMessages";
import GmailComposerDialog, {
  type GmailComposerFormValue,
} from "./GmailComposerDialog";
import { useDashboard } from "../../_context/DashboardContext";

interface GmailComposerProps {
  senderEmail: string | null;
  onSent?: () => void;
  openOnMount?: boolean;
  children: ReactNode;
}

type GmailComposerContextValue = {
  openButtonRef: React.RefObject<HTMLButtonElement | null>;
  openComposer: () => void;
  successMessage: string | null;
};

const GmailComposerContext = createContext<GmailComposerContextValue | null>(
  null,
);

export function useGmailComposer() {
  const context = useContext(GmailComposerContext);
  if (!context)
    throw new Error("useGmailComposer must be used within GmailComposer");
  return context;
}

const EMPTY_FORM: GmailComposerFormValue = {
  recipients: [{ name: "", email: "" }],
  cc: "",
  bcc: "",
  subject: "",
  body: "",
  html: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseAddresses(value: string) {
  return Array.from(
    new Set(
      value
        .split(/[,;\n]+/)
        .map((address) => address.trim())
        .filter(Boolean),
    ),
  );
}

function findInvalidAddress(fields: string[][]) {
  return fields.flat().find((address) => !EMAIL_PATTERN.test(address));
}

export default function GmailComposer({
  senderEmail,
  onSent,
  openOnMount = false,
  children,
}: GmailComposerProps) {
  const { team } = useDashboard();
  const [form, setForm] = useState<GmailComposerFormValue>(EMPTY_FORM);
  const [isOpen, setIsOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const isSendingRef = useRef(isSending);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const openedFromRouteRef = useRef(false);

  useEffect(() => {
    if (!openOnMount || openedFromRouteRef.current) return;
    openedFromRouteRef.current = true;
    setErrorMessage(null);
    setSuccessMessage(null);
    setForm(EMPTY_FORM);
    setIsOpen(true);
  }, [openOnMount]);

  useEffect(() => {
    isSendingRef.current = isSending;
  }, [isSending]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLInputElement>("input")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSendingRef.current) {
        setIsOpen(false);
        requestAnimationFrame(() => openButtonRef.current?.focus());
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const openComposer = () => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setForm(EMPTY_FORM);
    setIsOpen(true);
  };

  const closeComposer = () => {
    if (isSending) return;
    setIsOpen(false);
    requestAnimationFrame(() => openButtonRef.current?.focus());
  };

  const handleBackdropMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) closeComposer();
  };

  const updateForm = <K extends keyof GmailComposerFormValue>(
    field: K,
    value: GmailComposerFormValue[K],
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const updateRecipient = (
    index: number,
    field: "name" | "email",
    value: string,
  ) => {
    setForm((current) => ({
      ...current,
      recipients: current.recipients.map((recipient, recipientIndex) =>
        recipientIndex === index ? { ...recipient, [field]: value } : recipient,
      ),
    }));
    if (errorMessage) setErrorMessage(null);
  };

  const addRecipient = () => {
    setForm((current) => ({
      ...current,
      recipients: [...current.recipients, { name: "", email: "" }],
    }));
  };

  const removeRecipient = (index: number) => {
    setForm((current) => ({
      ...current,
      recipients:
        current.recipients.length === 1
          ? current.recipients
          : current.recipients.filter(
              (_, recipientIndex) => recipientIndex !== index,
            ),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending || !team) return;

    const recipients = form.recipients.map((recipient) => ({
      name: recipient.name.trim(),
      email: recipient.email.trim(),
    }));
    const recipientEmails = recipients.map((recipient) => recipient.email);
    const cc = parseAddresses(form.cc);
    const bcc = parseAddresses(form.bcc);
    const invalidAddress = findInvalidAddress([recipientEmails, cc, bcc]);

    if (
      recipientEmails.length === 0 ||
      recipientEmails.some((address) => !address)
    ) {
      setErrorMessage("받는 사람을 한 명 이상 입력해 주세요.");
      return;
    }

    if (invalidAddress) {
      setErrorMessage(`이메일 주소 형식을 확인해 주세요: ${invalidAddress}`);
      return;
    }

    const duplicateAddress = recipientEmails.find(
      (address, index) =>
        recipientEmails.findIndex(
          (candidate) => candidate.toLowerCase() === address.toLowerCase(),
        ) !== index,
    );

    if (duplicateAddress) {
      setErrorMessage(
        `중복된 수신자 이메일을 확인해 주세요: ${duplicateAddress}`,
      );
      return;
    }

    const request: GmailSendRequest = {
      to: recipients.map((recipient) => ({
        ...(recipient.name ? { name: recipient.name } : {}),
        to: recipient.email,
      })),
      cc,
      bcc,
      subject: form.subject.trim(),
      body: form.body.trim(),
      html: form.html,
    };

    if (!request.subject || !request.body) {
      setErrorMessage("제목과 내용을 모두 입력해 주세요.");
      return;
    }

    setIsSending(true);
    setErrorMessage(null);

    try {
      await sendGmailMessage(team.id, request);
      setForm(EMPTY_FORM);
      setSuccessMessage(
        recipientEmails.length > 1
          ? `${recipientEmails.length}명에게 메일을 보냈습니다.`
          : "메일을 성공적으로 보냈습니다.",
      );
      setIsOpen(false);
      requestAnimationFrame(() => openButtonRef.current?.focus());
      onSent?.();
    } catch (error) {
      setErrorMessage(getGmailMessageErrorMessage(error));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <GmailComposerContext.Provider
      value={{ openButtonRef, openComposer, successMessage }}
    >
      {children}

      {isOpen && (
        <GmailComposerDialog
          senderEmail={senderEmail}
          form={form}
          isSending={isSending}
          errorMessage={errorMessage}
          dialogRef={dialogRef}
          onClose={closeComposer}
          onBackdropMouseDown={handleBackdropMouseDown}
          onFieldChange={updateForm}
          onRecipientChange={updateRecipient}
          onAddRecipient={addRecipient}
          onRemoveRecipient={removeRecipient}
          onSubmit={handleSubmit}
        />
      )}
    </GmailComposerContext.Provider>
  );
}
