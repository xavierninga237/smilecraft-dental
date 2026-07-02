"use client";

import {
  createContext, useCallback, useContext, useState, type ReactNode,
} from "react";
import { Modal } from "@/components/ui/Modal";
import { AppointmentForm } from "@/components/forms/AppointmentForm";

interface BookingContextValue { open: () => void; close: () => void; isOpen: boolean; }

const BookingContext = createContext<BookingContextValue>({
  open: () => {}, close: () => {}, isOpen: false,
});

export function useBooking() {
  return useContext(BookingContext);
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  return (
    <BookingContext.Provider value={{ open, close, isOpen }}>
      {children}
      <Modal isOpen={isOpen} onClose={close}>
        <AppointmentForm onDone={close} />
      </Modal>
    </BookingContext.Provider>
  );
}
