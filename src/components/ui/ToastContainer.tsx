import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Snackbar, Alert, AlertTitle, Slide, SlideProps } from '@mui/material';
import { RootState } from 'store';
import { removeToast } from 'store/slices/uiSlice';

function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="left" />;
}

const ToastContainer: React.FC = () => {
  const dispatch = useDispatch();
  const { toasts } = useSelector((state: RootState) => state.ui);

  useEffect(() => {
    toasts.forEach(toast => {
      if (toast.duration && toast.duration > 0) {
        const timer = setTimeout(() => {
          dispatch(removeToast(toast.id));
        }, toast.duration);

        return () => clearTimeout(timer);
      }
    });
  }, [toasts, dispatch]);

  const handleClose = (toastId: string) => {
    dispatch(removeToast(toastId));
  };

  return (
    <>
      {toasts.map((toast, index) => (
        <Snackbar
          key={toast.id}
          open={true}
          onClose={() => handleClose(toast.id)}
          TransitionComponent={SlideTransition}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          sx={{
            top: `${80 + index * 80}px !important`,
            zIndex: 9999,
          }}
        >
          <Alert
            onClose={() => handleClose(toast.id)}
            severity={toast.type}
            variant="filled"
            sx={{
              minWidth: 300,
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            }}
          >
            <AlertTitle sx={{ fontWeight: 600 }}>
              {toast.title}
            </AlertTitle>
            {toast.message}
          </Alert>
        </Snackbar>
      ))}
    </>
  );
};

export default ToastContainer;