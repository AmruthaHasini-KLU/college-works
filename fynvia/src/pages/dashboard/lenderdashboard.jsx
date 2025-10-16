import React, { useState } from "react";
import { DashboardLayout } from "../../components/dashboardlayout";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";

export function LenderDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const sidebar = (
    <div className="p-4 space-y-2">
      {["dashboard", "my borrowers", "loans", "reports", "settings"].map((tab) => (
        <Button
          key={tab}
          variant={activeTab === tab ? "default" : "ghost"}
          className="w-full justify-start"
          onClick={() => setActiveTab(tab)}
        >
          {tab.charAt(0).toUpperCase() + tab.slice(1)}
        </Button>
      ))}
    </div>
  );

  return (
    <DashboardLayout sidebar={sidebar} title="Lender Dashboard">
      {/* Dashboard Overview */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Dashboard Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card><CardHeader><CardTitle>Total Borrowers</CardTitle></CardHeader><CardContent>120</CardContent></Card>
            <Card><CardHeader><CardTitle>Active Loans</CardTitle></CardHeader><CardContent>50</CardContent></Card>
            <Card><CardHeader><CardTitle>Pending Requests</CardTitle></CardHeader><CardContent>10</CardContent></Card>
            <Card><CardHeader><CardTitle>Revenue</CardTitle></CardHeader><CardContent>₹5,00,000</CardContent></Card>
          </div>
        </div>
      )}

      {/* My Borrowers */}
      {activeTab === "my borrowers" && (
        <Card>
          <CardHeader><CardTitle>Borrowers</CardTitle></CardHeader>
          <CardContent>Borrowers table here</CardContent>
        </Card>
      )}

      {/* Loans */}
      {activeTab === "loans" && (
        <Card>
          <CardHeader><CardTitle>Loans</CardTitle></CardHeader>
          <CardContent>Loans table here</CardContent>
        </Card>
      )}

      {/* Reports */}
      {activeTab === "reports" && (
        <Card>
          <CardHeader><CardTitle>Reports</CardTitle></CardHeader>
          <CardContent>Charts and analytics here</CardContent>
        </Card>
      )}

      {/* Settings */}
      {activeTab === "settings" && (
        <Card>
          <CardHeader><CardTitle>Settings</CardTitle></CardHeader>
          <CardContent>Account settings here</CardContent>
        </Card>
      )}
    </DashboardLayout>
  );
}
