/**
 * Vercel Web Analytics Integration
 * 
 * This file initializes Vercel Web Analytics for the application.
 * Analytics will be automatically tracked when deployed to Vercel.
 * 
 * Documentation: https://vercel.com/docs/analytics/quickstart
 */

(function() {
  'use strict';
  
  // Initialize the analytics queue
  window.va = window.va || function () { 
    (window.vaq = window.vaq || []).push(arguments); 
  };
  
  // Load the Vercel Analytics script
  // This script will be automatically provided by Vercel when deployed
  // It tracks page views and Web Vitals (LCP, FID, CLS, etc.)
  var script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/insights/script.js';
  
  // Append the script to the document
  var firstScript = document.getElementsByTagName('script')[0];
  if (firstScript && firstScript.parentNode) {
    firstScript.parentNode.insertBefore(script, firstScript);
  } else {
    document.head.appendChild(script);
  }
})();
