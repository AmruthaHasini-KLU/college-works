import React, { useState } from "react";
import { DashboardLayout } from "../../components/dashboardlayout";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";

export function BorrowerDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const sidebar = (
    <div className="p-4 space-y-2">
      {["dashboard", "my loans", "loan history", "settings"].map((tab) => (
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
    <DashboardLayout sidebar={sidebar} title="Borrower Dashboard">
      {/* Dashboard Overview */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Profile Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card><CardHeader><CardTitle>Name</CardTitle></CardHeader><CardContent>John Doe</CardContent></Card>
            <Card><CardHeader><CardTitle>Email</CardTitle></CardHeader><CardContent>john@example.com</CardContent></Card>
            <Card><CardHeader><CardTitle>Aadhaar</CardTitle></CardHeader><CardContent>1234-5678-9012</CardContent></Card>
            <Card><CardHeader><CardTitle>PAN</CardTitle></CardHeader><CardContent>ABCDE1234F</CardContent></Card>
          </div>
        </div>
      )}

      {/* My Loans */}
      {activeTab === "my loans" && (
        <Card>
          <CardHeader><CardTitle>Active Loans</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Lender</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { lender: "ABC Bank", amount: 50000, status: "Active" },
                  { lender: "XYZ Finance", amount: 30000, status: "Completed" },
                ].map((loan, i) => (
                  <TableRow key={i}>
                    <TableCell>{loan.lender}</TableCell>
                    <TableCell>₹{loan.amount}</TableCell>
                    <TableCell>
                      <Badge className={loan.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                        {loan.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Loan History */}
      {activeTab === "loan history" && (
        <Card>
          <CardHeader><CardTitle>Loan History</CardTitle></CardHeader>
          <CardContent>Loan history table or charts here</CardContent>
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
