import React from 'react';
import { Mail, Settings, Key, FileText } from 'lucide-react';

const EmailSetup = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Mail className="text-blue-600" />
        EmailJS Setup Guide
      </h2>
      
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-800">
            Follow these steps to make your contact form send real emails:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Step 1 */}
          <div className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold">1</span>
              </div>
              <h3 className="text-lg font-semibold">Create EmailJS Account</h3>
            </div>
            <ul className="space-y-2 text-gray-600">
              <li>• Go to <a href="https://www.emailjs.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">emailjs.com</a></li>
              <li>• Sign up for a free account</li>
              <li>• Verify your email address</li>
            </ul>
          </div>

          {/* Step 2 */}
          <div className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Settings className="text-purple-600" size={16} />
              </div>
              <h3 className="text-lg font-semibold">Add Email Service</h3>
            </div>
            <ul className="space-y-2 text-gray-600">
              <li>• Go to Email Services</li>
              <li>• Add Gmail, Outlook, or other provider</li>
              <li>• Follow authentication steps</li>
            </ul>
          </div>

          {/* Step 3 */}
          <div className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <FileText className="text-green-600" size={16} />
              </div>
              <h3 className="text-lg font-semibold">Create Email Template</h3>
            </div>
            <ul className="space-y-2 text-gray-600">
              <li>• Go to Email Templates</li>
              <li>• Create new template</li>
              <li>• Use variables: {{from_name}}, {{from_email}}, {{subject}}, {{message}}</li>
            </ul>
          </div>

          {/* Step 4 */}
          <div className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <Key className="text-orange-600" size={16} />
              </div>
              <h3 className="text-lg font-semibold">Update Code</h3>
            </div>
            <ul className="space-y-2 text-gray-600">
              <li>• Copy your Service ID</li>
              <li>• Copy your Template ID</li>
              <li>• Copy your Public Key</li>
              <li>• Replace placeholders in Contact.tsx</li>
            </ul>
          </div>
        </div>

        {/* Code Example */}
        <div className="bg-gray-900 rounded-lg p-4">
          <h4 className="text-white font-semibold mb-2">Replace these values in Contact.tsx:</h4>
          <pre className="text-green-400 text-sm overflow-x-auto">
{`const serviceId = 'service_xxxxxxx';     // Your Service ID
const templateId = 'template_xxxxxxx';   // Your Template ID  
const publicKey = 'xxxxxxxxxxxxxxxx';   // Your Public Key`}
          </pre>
        </div>

        {/* Sample Template */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-semibold mb-2">Sample Email Template:</h4>
          <div className="bg-white border rounded p-3 text-sm">
            <p><strong>Subject:</strong> New Contact Form Message: {`{{subject}}`}</p>
            <p><strong>From:</strong> {`{{from_name}}`} ({`{{from_email}}`})</p>
            <p><strong>Message:</strong></p>
            <p>{`{{message}}`}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailSetup;