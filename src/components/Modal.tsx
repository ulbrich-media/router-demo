import { type ReactNode } from 'react'
import { XIcon} from "lucide-react";

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  size?: "sm" | "lg"
}

export function Modal({ isOpen, onClose, children, size = "sm" }: ModalProps) {
    return (
        <dialog className="modal" open={isOpen} onClose={onClose}>
            <div className={`modal-box ${size === "lg" ? 'max-w-4xl' : 'max-w-lg'}`}>
                <form method="dialog">
                    <button className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3">
                        <XIcon className="size-4" />
                    </button>
                </form>
                {children}
            </div>
            <div className="modal-backdrop backdrop-blur-xs" onClick={onClose} />
        </dialog>
    )

}