"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function getCurrentYear() {
  return String(new Date().getFullYear());
}

function getServerYear() {
  return "";
}

export function CurrentYear() {
  const year = useSyncExternalStore(subscribe, getCurrentYear, getServerYear);
  return <span>{year}</span>;
}
