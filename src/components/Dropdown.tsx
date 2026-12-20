import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type DropdownProps = {
    id: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
    placeholder?: string;
    icon?: ReactNode;
    required?: boolean;
};

function Dropdown({ id, value, options, onChange, placeholder = "Select", icon, required = false }: DropdownProps) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) {
            return;
        }

        function handlePointerDown(event: MouseEvent) {
            if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open]);

    return (
        <div className={`dropdown${open ? " dropdown--open" : ""}`} ref={rootRef}>
            <button
                type="button"
                id={id}
                className={`dropdown__trigger${value ? " dropdown__trigger--selected" : ""}`}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-required={required || undefined}
                aria-controls={open ? `${id}-menu` : undefined}
                onClick={() => setOpen((isOpen) => !isOpen)}
            >
                <span className="dropdown__value">
                    {!value && icon && <span className="dropdown__icon">{icon}</span>}
                    <span>{value || placeholder}</span>
                </span>
                <ChevronDown className="dropdown__chevron" size={18} aria-hidden="true" />
            </button>

            {open && (
                <ul id={`${id}-menu`} className="dropdown__menu" role="listbox" aria-labelledby={id}>
                    {options.map((option) => (
                        <li key={option} role="none">
                            <button
                                type="button"
                                role="option"
                                aria-selected={option === value}
                                className="dropdown__option"
                                onClick={() => {
                                    onChange(option);
                                    setOpen(false);
                                }}
                            >
                                {option}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Dropdown;
