"use client";

import React, { useEffect, useRef, useState } from "react";
import CourseInquiryForm from "@/components/forms/course-inquiry-form";

const CoursePageWrapper = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const reopenTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Initial open
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Detect close and reopen after 10 sec
  useEffect(() => {
    if (!isOpen) {
      // clear any existing timer
      if (reopenTimerRef.current) {
        clearTimeout(reopenTimerRef.current);
      }

      // set new reopen timer
      reopenTimerRef.current = setTimeout(() => {
        setIsOpen(true);
      }, 10000);
    }

    return () => {
      if (reopenTimerRef.current) {
        clearTimeout(reopenTimerRef.current);
      }
    };
  }, [isOpen]);

  return (
    <>
      {children}
      <CourseInquiryForm isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
};

export default CoursePageWrapper;
