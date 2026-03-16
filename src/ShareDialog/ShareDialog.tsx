import * as React from "react";

import { Dialog } from "@base-ui/react/dialog";
import { Button } from "@base-ui/react/button";
import { Toast } from "@base-ui/react/toast";

import {
  ShareIcon,
  CopyIcon,
  MailIcon,
  MessageCircleIcon,
  EllipsisIcon,
  XIcon,
} from "lucide-react";

import {
  onCopyClick,
  onSMSClick,
  onMailClick,
  hasNavigatorShare,
  onMoreOptionsClick,
} from "./ShareDialog.utils";

import { ShareDialogToast } from "./ShareDialogToast";

import styles from "./ShareDialog.module.css";

const anchoredToastManager = Toast.createToastManager();

export function ShareDialog() {
  const isShareSupported = hasNavigatorShare();

  return (
    <Toast.Provider toastManager={anchoredToastManager}>
      <Dialog.Root>
        <Dialog.Trigger className={styles.Button}>
          <ShareIcon size={16} /> Share
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop className={styles.Backdrop} />
          <Dialog.Popup className={styles.Popup}>
            <Dialog.Close className={styles.closeButton} aria-label="Close">
              <XIcon size={16} />
            </Dialog.Close>

            <div className={styles.content}>
              <Dialog.Title className={styles.Title}>
                Share this page
              </Dialog.Title>
              <Dialog.Description className={styles.Description}>
                Creates a link to this page that you can share with others.
              </Dialog.Description>

              <div className={styles.grid}>
                <CopyLinkButton />

                <Button className={styles.shareButton} onClick={onMailClick}>
                  <MailIcon size={16} />
                  Email
                </Button>

                <Button className={styles.shareButton} onClick={onSMSClick}>
                  <MessageCircleIcon size={16} />
                  Text Message
                </Button>

                {isShareSupported ? (
                  <Button
                    className={styles.shareButton}
                    onClick={onMoreOptionsClick}
                  >
                    <EllipsisIcon size={16} />
                    More options
                  </Button>
                ) : null}
              </div>
            </div>

            <ShareDialogToast />
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </Toast.Provider>
  );
}

function CopyLinkButton() {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    onCopyClick();
    setCopied(true);

    anchoredToastManager.add({
      description: "Copied",
      timeout: 1200,
      onClose: () => {
        setCopied(false);
      },
    });
  };

  return (
    <Button
      className={styles.shareButton}
      onClick={handleCopy}
      disabled={copied}
      focusableWhenDisabled
    >
      <CopyIcon size={16} />
      Copy link
    </Button>
  );
}
