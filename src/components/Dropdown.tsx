import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type DropdownProps = {
    id: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
    placeholder?: string;
    icon?: ReactNode;
    required?: boolean;
    invalid?: boolean;
    describedBy?: string;
};

function Dropdown({
    id,
    value,
    options,
    onChange,
    placeholder = "Select",
    icon,
    required = false,
    invalid = false,
    describedBy,
}: DropdownProps) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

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
                triggerRef.current?.focus();
            }
        }

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open]);

    useEffect(() => {
        if (open) {
            const selectedIndex = Math.max(options.indexOf(value), 0);
            optionRefs.current[selectedIndex]?.focus();
        }
    }, [open, options, value]);

    function handleTriggerKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
        }
    }

    function handleOptionKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>, index: number) {
        const lastIndex = options.length - 1;

        switch (event.key) {
            case "ArrowDown":
                event.preventDefault();
                optionRefs.current[index === lastIndex ? 0 : index + 1]?.focus();
                break;
            case "ArrowUp":
                event.preventDefault();
                optionRefs.current[index === 0 ? lastIndex : index - 1]?.focus();
                break;
            case "Home":
                event.preventDefault();
                optionRefs.current[0]?.focus();
                break;
            case "End":
                event.preventDefault();
                optionRefs.current[lastIndex]?.focus();
                break;
            case "Escape":
                event.preventDefault();
                setOpen(false);
                triggerRef.current?.focus();
                break;
            case "Tab":
                setOpen(false);
                break;
        }
    }

    return (
        <div className={`dropdown${open ? " dropdown--open" : ""}`} ref={rootRef}>
            <button
                type="button"
                id={id}
                ref={triggerRef}
                className={`dropdown__trigger${value ? " dropdown__trigger--selected" : ""}`}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-required={required || undefined}
                aria-invalid={invalid || undefined}
                aria-describedby={describedBy}
                aria-controls={open ? `${id}-menu` : undefined}
                onClick={() => setOpen((isOpen) => !isOpen)}
                onKeyDown={handleTriggerKeyDown}
            >
                <span className="dropdown__value">
                    {!value && icon && <span className="dropdown__icon">{icon}</span>}
                    <span>{value || placeholder}</span>
                </span>
                <ChevronDown className="dropdown__chevron" size={18} aria-hidden="true" />
            </button>

            {open && (
                <ul id={`${id}-menu`} className="dropdown__menu" role="listbox" aria-labelledby={id}>
                    {options.map((option, index) => (
                        <li key={option} role="none">
                            <button
                                type="button"
                                ref={(element) => {
                                    optionRefs.current[index] = element;
                                }}
                                role="option"
                                tabIndex={-1}
                                aria-selected={option === value}
                                className="dropdown__option"
                                onClick={() => {
                                    onChange(option);
                                    setOpen(false);
                                    triggerRef.current?.focus();
                                }}
                                onKeyDown={(event) => handleOptionKeyDown(event, index)}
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
