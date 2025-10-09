// src/pages/dashboard/admin/admindashboard.jsx
import React, { useState } from "react";
import { Users, CreditCard, AlertTriangle, Shield, Search, Eye, Edit, Trash2, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";
import { DashboardLayout } from "../../components/dashboardlayout";

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  // Sample data
  const users = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "Borrower", status: "Active" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Lender", status: "Pending" },
  ];

  const loans = [
    { id: 1, borrower: "John Doe", lender: "Jane Smith", amount: 50000, status: "Active" },
    { id: 2, borrower: "Mike Johnson", lender: "Invest Corp", amount: 30000, status: "Pending" },
  ];

  // Sidebar
  const sidebar = (
    <div className="p-4 space-y-2">
      {["dashboard", "users", "loans", "reports", "settings"].map((tab) => (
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
    <DashboardLayout sidebar={sidebar} title="Admin Dashboard">
      {/* Dashboard Overview */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Dashboard Overview</h2>
          <p className="text-gray-600">Quick summary of platform activity.</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader><CardTitle>Total Users</CardTitle></CardHeader>
              <CardContent><div className="text-2xl font-bold">1247</div></CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Active Loans</CardTitle></CardHeader>
              <CardContent><div className="text-2xl font-bold">89</div></CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Pending Approvals</CardTitle></CardHeader>
              <CardContent><div className="text-2xl font-bold">12</div></CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Security Alerts</CardTitle></CardHeader>
              <CardContent><div className="text-2xl font-bold">3</div></CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* User Management */}
      {activeTab === "users" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">User Management</h2>
            <Button>Add User</Button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input placeholder="Search users..." className="pl-10" />
          </div>

          <Card>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((u) => (
                    <TableRow key={u.id}>
                      <TableCell>{u.name}</TableCell>
                      <TableCell>{u.email}</TableCell>
                      <TableCell>{u.role}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            u.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }
                        >
                          {u.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm"><Eye className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="sm"><Edit className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="sm"><Trash2 className="h-4 w-4" /></Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Loan Management */}
      {activeTab === "loans" && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Loan Management</h2>
          <p className="text-gray-600">View and manage all loans.</p>

          <Card>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Borrower</TableHead>
                    <TableHead>Lender</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loans.map((loan) => (
                    <TableRow key={loan.id}>
                      <TableCell>{loan.borrower}</TableCell>
                      <TableCell>{loan.lender}</TableCell>
                      <TableCell>₹{loan.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            loan.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }
                        >
                          {loan.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Reports */}
      {activeTab === "reports" && (
        <div className="space-y-6 text-center">
          <h2 className="text-2xl font-bold">Reports & Analytics</h2>
          <p className="text-gray-600">Insights about user and loan performance.</p>
          <BarChart3 className="h-16 w-16 text-gray-400 mx-auto" />
          <p className="text-gray-500">Charts will appear here</p>
        </div>
      )}

      {/* Settings */}
      {activeTab === "settings" && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Security Settings</h2>
          <Card>
            <CardContent className="space-y-2">
              <div className="flex justify-between"><span>SSL Certificate</span><Badge>Valid</Badge></div>
              <div className="flex justify-between"><span>Data Encryption</span><Badge>Enabled</Badge></div>
              <div className="flex justify-between"><span>Backup Status</span><Badge>Up to Date</Badge></div>
            </CardContent>
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
}
