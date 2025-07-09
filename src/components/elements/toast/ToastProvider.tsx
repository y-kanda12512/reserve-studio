"use client";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const Notification = () => (
    <ToastContainer
        position="top-right"
        autoClose={4000}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        limit={3}
        theme="colored"
        className="font-semibold mb-6 text-xs lg:w-full space-y-1"
        closeButton={false}
    />
);
