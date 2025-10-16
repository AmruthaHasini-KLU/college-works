import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 space-y-6">
      <h1 className="text-4xl font-bold">Welcome to Fynvia</h1>
      <p className="text-gray-600">Manage your loans, accounts, and analytics all in one place.</p>
      <div className="space-x-4">
        <Link to="/login"><Button>Login</Button></Link>
        <Link to="/signup"><Button variant="outline">Signup</Button></Link>
      </div>
    </div>
  );
}
