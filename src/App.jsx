import React, { useState } from "react";
import {
  Home,
  Pen,
  Rocket,
  FileText,
  Users,
  Clock,
  Mail,
  Settings,
  Play,
  Search,
  Mic,
  ChevronDown,
  Edit2,
  RotateCcw,
  Copy,
} from "lucide-react";

const App = () => {
  const [selectedHeadcount, setSelectedHeadcount] = useState("1-10...");
  const [selectedLocation, setSelectedLocation] = useState("India...");
  const [selectedRevenue, setSelectedRevenue] = useState("50L - 1Cr...");
  const [selectedDepartment, setSelectedDepartment] = useState(
    "Search department..."
  );

  const sidebarItems = [
    { icon: Home, active: true },
    { icon: Rocket, active: false },
    { icon: FileText, active: false },
    { icon: Users, active: false },
    { icon: Clock, active: false },
    { icon: Mail, active: false },
    { icon: Settings, active: false },
    { icon: Play, active: false },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Left Sidebar */}
      <div className="w-16 bg-white border-r border-gray-200 flex flex-col items-center py-4 space-y-4 shrink-0">
        {/* Logo */}
        <div className="w-10 h-10 bg-transparent from-yellow-400 to-orange-400 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">✨</span>
        </div>

        {/* Profile Avatar */}
        <div className="w-10 h-10 rounded-full overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Navigation Items */}
        <div className="flex flex-col space-y-3 mt-8">
          {sidebarItems.map((item, index) => (
            <button
              key={index}
              className={`p-3 rounded-lg transition-colors ${
                item.active
                  ? "text-yellow-600 bg-transparent p-1"
                  : "text-gray-400 hover:text-gray-600 bg-transparent p-1"
              }`}
            >
              <item.icon size={20} />
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex min-w-0">
        {/* Chat Section */}
        <div className="flex-1 bg-white border-r border-gray-200 flex flex-col min-w-0">
          {/* Header */}
          <div className="border-b border-gray-200 p-4 flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-3">
              <button className="text-gray-400 hover:text-gray-600 bg-transparent border-gray-400 p-2">
                <ChevronDown className="rotate-90" size={20} />
              </button>

<div className="flex items-center gap-2 px-3 py-1.5 border border-gray-400 p-2 rounded-lg bg-transparent min-w-[150px]">
      {/* Editable Title */}
      <div
        className="text-black flex-1 text-base font-medium outline-none cursor-text"
        contentEditable="true"
      >
        Untitled List
      </div>

      {/* Pen Icon */}
      <button className="text-black hover:text-gray-600 bg-transparent p-1">
        <Pen size={18} strokeWidth={2} />
      </button>
    </div>

    <div className="flex items-center justify-between w-full px-6 py-3">
      {/* Steps */}
      <div className="flex items-center gap-10">
        {/* Step 1 - Active */}
        <div className="flex flex-col items-center">
          <div className="h-1.5 w-24 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400"></div>
          <span className="text-sm font-medium text-yellow-500 mt-1">Who</span>
        </div>

        {/* Step 2 */}
        <div className="flex flex-col items-center">
          <div className="h-1.5 w-24 rounded-full bg-gray-300"></div>
          <span className="text-sm font-medium text-gray-500 mt-1">What/Why</span>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col items-center">
          <div className="h-1.5 w-24 rounded-full bg-gray-300"></div>
          <span className="text-sm font-medium text-gray-500 mt-1">Where</span>
        </div>

        {/* Step 4 */}
        <div className="flex flex-col items-center">
          <div className="h-1.5 w-24 rounded-full bg-gray-300"></div>
          <span className="text-sm font-medium text-gray-500 mt-1">When</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
                    <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 bg-transparent p-1">
                Save
              </button>
        <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-semibold">
          Make Campaign
        </button>
      </div>
    </div>

            </div>
          </div>

          {/* Progress Tabs */}
          <div className="border-b border-gray-200 px-4 shrink-0">
            <div className="flex space-x-8 overflow-x-auto">
              <div className="py-3 border-b-2 border-yellow-400 text-yellow-600 font-medium whitespace-nowrap">
                Who
              </div>
              <div className="py-3 text-gray-400 whitespace-nowrap">What/Why</div>
              <div className="py-3 text-gray-400 whitespace-nowrap">Where</div>
              <div className="py-3 text-gray-400 whitespace-nowrap">When</div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 p-6 overflow-y-auto">
            {/* Chat Header */}
            <div className="flex items-center space-x-2 mb-8">
              <span className="text-2xl">✨</span>
              <h1 className="text-2xl font-semibold text-gray-900">Oslo chat</h1>
            </div>

            {/* Chat Messages */}
            <div className="space-y-6">
              {/* Initial Message */}
              <div className="flex items-start space-x-3">
                <div className="flex-1">
                  <p className="text-gray-900">
                    Hello I'm Oslo. Tell me what's on your mind
                  </p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-400">
                    
                    <button className="flex items-center space-x-1 hover:text-gray-600 bg-transparent p-0">
                      <Copy size={14} />
                    </button>
<button className="flex items-center space-x-1 hover:text-gray-600 bg-transparent p-0">
                      <RotateCcw size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {/* User Message Bubble */}
              <div className="flex justify-end">
                <div className="text-black bg-blue-500  px-4 py-2 border rounded-lg bg-gray-100">
                  Create leads on Tech targets
                </div>
              </div>

              {/* Oslo Response */}
              <div className="flex items-start space-x-3">
                
                <div className="flex-1">
                  <p className="text-gray-900">
                    ICP updated to target Tech Companies. If you want to specify
                    roles, locations, or other criteria for decision-makers,
                    please let me know
                  </p>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-400">
                    <button className="flex items-center space-x-1 hover:text-gray-600 bg-transparent p-0">
                      <Copy size={14} />
                    </button>
<button className="flex items-center space-x-1 hover:text-gray-600 bg-transparent p-0">
                      <RotateCcw size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="mt-8">
              <div className="relative">
                <div className="flex items-center bg-gray-50 rounded-lg border border-gray-200 px-4 py-3">
                  <Search size={20} className="text-gray-400 mr-3" />
                  <input
                    type="text"
                    placeholder=""
                    className="flex-1 bg-transparent border-none outline-none text-gray-900"
                  />
                  <button className="text-yellow-500 hover:text-yellow-600 bg-transparent ml-2">
                    <Mic size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Target Definition */}
        <div className="w-96 bg-white p-6 overflow-y-auto shrink-0">
          <div className="space-y-6">
            {/* Header */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Let's define your <span className="text-yellow-500">targets</span>
              </h2>
              <p className="text-sm text-gray-500">
                Focus on the most relevant fields to shape your ICP — all fields
                are optional
              </p>
            </div>

            {/* Company Profile Section */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Company Profile
              </h3>

              {/* Company Headcount */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Headcount
                </label>
                <div className="relative">
                  <select
                    value={selectedHeadcount}
                    onChange={(e) => setSelectedHeadcount(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 appearance-none cursor-pointer"
                  >
                    <option>1-10...</option>
                    <option>11-50</option>
                    <option>51-200</option>
                    <option>201-500</option>
                    <option>500+</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3 top-3 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Company HQ Locations */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company HQ Locations
                </label>
                <div className="relative">
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 appearance-none cursor-pointer"
                  >
                    <option>India...</option>
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>Australia</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3 top-3 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Revenue Range */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Revenue range
                </label>
                <div className="relative">
                  <select
                    value={selectedRevenue}
                    onChange={(e) => setSelectedRevenue(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 appearance-none cursor-pointer"
                  >
                    <option>50L - 1Cr...</option>
                    <option>1-5 Cr</option>
                    <option>5-10 Cr</option>
                    <option>10-50 Cr</option>
                    <option>50+ Cr</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3 top-3 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>
            </div>

            {/* Prospect Profile Section */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Prospect Profile
              </h3>

              {/* Department */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department
                </label>
                <div className="relative">
                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-500 appearance-none cursor-pointer"
                  >
                    <option>Search department...</option>
                    <option>Engineering</option>
                    <option>Marketing</option>
                    <option>Sales</option>
                    <option>HR</option>
                    <option>Finance</option>
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3 top-3 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
