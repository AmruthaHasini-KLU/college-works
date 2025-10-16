// src/pages/dashboard/analyst/analystdashboard.jsx
import React, { useState } from "react";
import { DashboardLayout } from "../../components/dashboardlayout";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Progress } from "../../components/ui/progress";
import { BarChart3, RefreshCcw } from "lucide-react";

export function AnalystDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  // Mock data
  const stats = {
    totalLoans: 1247,
    approvalRate: 78.5,
    defaultRate: 3.2,
    avgAmount: 65000,
  };

  const loansByStatus = [
    { status: "Active", percent: 40 },
    { status: "Pending", percent: 20 },
    { status: "Completed", percent: 35 },
    { status: "Defaulted", percent: 5 },
  ];

  const riskAnalysis = [
    { category: "Low", count: 750, rate: 1.2 },
    { category: "Medium", count: 300, rate: 4.5 },
    { category: "High", count: 120, rate: 10.8 },
  ];

  // Sidebar navigation
  const sidebar = (
    <div className="p-4 space-y-2">
      {["dashboard", "reports", "analysis", "settings"].map((tab) => (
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
    <DashboardLayout sidebar={sidebar} title="Analyst Dashboard">
      {/* Dashboard */}
      {activeTab === "dashboard" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Dashboard Overview</h2>
            <Button variant="outline">
              <RefreshCcw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader><CardTitle>Total Loans</CardTitle></CardHeader>
              <CardContent className="text-2xl font-bold">{stats.totalLoans}</CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Approval Rate</CardTitle></CardHeader>
              <CardContent className="text-2xl font-bold">{stats.approvalRate}%</CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Default Rate</CardTitle></CardHeader>
              <CardContent className="text-2xl font-bold">{stats.defaultRate}%</CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Avg Loan (₹)</CardTitle></CardHeader>
              <CardContent className="text-2xl font-bold">{stats.avgAmount}</CardContent>
            </Card>
          </div>

          {/* Loan Status */}
          <Card>
            <CardHeader><CardTitle>Loan Status</CardTitle></CardHeader>
            <CardContent>
              {loansByStatus.map((loan) => (
                <div key={loan.status} className="mb-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span>{loan.status}</span>
                    <span>{loan.percent}%</span>
                  </div>
                  <Progress value={loan.percent} />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Risk Analysis */}
          <Card>
            <CardHeader><CardTitle>Risk Analysis</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Risk Level</TableHead>
                    <TableHead>Count</TableHead>
                    <TableHead>Default Rate</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {riskAnalysis.map((r) => (
                    <TableRow key={r.category}>
                      <TableCell>
                        <Badge
                          className={
                            r.category === "Low"
                              ? "bg-green-100 text-green-800"
                              : r.category === "Medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }
                        >
                          {r.category}
                        </Badge>
                      </TableCell>
                      <TableCell>{r.count}</TableCell>
                      <TableCell>{r.rate}%</TableCell>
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
          <h2 className="text-2xl font-bold">Reports Overview</h2>
          <p className="text-gray-600">Download and view performance reports.</p>
          <BarChart3 className="h-16 w-16 text-gray-400 mx-auto" />
          <p>Reports chart will appear here.</p>
        </div>
      )}

      {/* Analysis */}
      {activeTab === "analysis" && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Data Analysis</h2>
          <Card>
            <CardHeader><CardTitle>Customer Segmentation</CardTitle></CardHeader>
            <CardContent>
              {[
                { label: "First-time Borrowers", value: 45 },
                { label: "Repeat Customers", value: 35 },
                { label: "High-Value Customers", value: 20 },
              ].map((item) => (
                <div key={item.label} className="mb-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span>{item.label}</span>
                    <span>{item.value}%</span>
                  </div>
                  <Progress value={item.value} />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Settings */}
      {activeTab === "settings" && (
        <div className="space-y-6 text-center">
          <h2 className="text-2xl font-bold">Settings</h2>
          <p className="text-gray-600">Customize dashboard preferences.</p>
          <Button>Save Changes</Button>
        </div>
      )}
    </DashboardLayout>
  );
}
