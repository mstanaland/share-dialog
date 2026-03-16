import { Toast } from "@base-ui/react/toast";
import { CheckIcon } from "lucide-react";

import styles from "./ShareDialogToast.module.css";

export function ShareDialogToast() {
  const { toasts } = Toast.useToastManager();

  return (
    <Toast.Viewport className={styles.toastViewport}>
      {toasts.map((toast) => (
        <Toast.Root
          key={toast.id}
          toast={toast}
          className={styles.StackedToast}
        >
          <Toast.Content className={styles.Content}>
            <div className={styles.checkCircle}>
              <CheckIcon size={12} strokeWidth={3} />
            </div>
            <Toast.Title className={styles.Title} />
            <Toast.Description className={styles.Description} />
          </Toast.Content>
        </Toast.Root>
      ))}
    </Toast.Viewport>
  );
}
