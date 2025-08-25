"use client";

import Link from "next/link";
import { UserButton, useAuth } from "@clerk/nextjs";

const Header = ({ username }) => {
  const { isSignedIn, userId } = useAuth();

  return (
    <nav className="flex items-center justify-between px-6 py-4 mb-5 bg-blue-600">
      {/* Logo */}
      <div className="flex items-center">
        <Link href="/">
          <span className="text-lg font-bold text-white uppercase">
            Clerk App
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex items-center text-white">
        {!isSignedIn && (
          <>
            <Link
              href="/sign-in"
              className="text-gray-300 hover:text-white mr-4"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="text-gray-300 hover:text-white mr-4"
            >
              Sign Up
            </Link>
          </>
        )}

        {userId && (
          <Link
            href="/profile"
            className="text-gray-300 hover:text-white mr-4"
          >
            Profile
          </Link>
        )}

        {/* Clerk User Menu */}
        <div className="ml-auto">
          <UserButton afterSwitchSessionUrl="/" />
        </div>
      </div>
    </nav>
  );
};

export default Header;

