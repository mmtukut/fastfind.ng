# **App Name**: GombePlannerAssist

## Project Overview:

Satellite-Based Automated Building Detection and Classification System for Urban Planning in Gombe State Using Machine Learning. A research project developed at Gombe State University in collaboration with GOSUPDA.

## Core Features:

- Building Mapping: Display 245,254 building footprints on a map using Mapbox GL JS with custom styling and layers to differentiate building types (Residential, Commercial, Industrial).
- Machine Learning Classification: Random Forest classifier trained on geometric features (area, perimeter, compactness) achieving 99.998% accuracy.
- Data Filtering: Filter buildings based on type (residential, commercial, industrial), size range, and detection confidence to refine the displayed data.
- Statistics Dashboard: Provide a dashboard with key metrics such as total buildings, total area, building classifications, and distribution by type with visual charts.
- Interactive Spatial Analysis: Real-time filtering and visualization of classified building data to support infrastructure planning and development control.
- Data Export: Allow exporting filtered or full building data as a CSV file for use in external GIS software and spreadsheet analysis.
- Property Detail View: Click individual buildings to view detailed information including classification, area, perimeter, compactness, and coordinates.

## Style Guidelines:

- Primary color: Government Blue with warmth (#3B82F6) for the main brand color.
- Background color: Light gray (#F9FAFB) to provide a clean backdrop for content.
- Accent color: Emerald green (#10B981) for success states, particularly for residential buildings.
- Font: 'Inter' (sans-serif) for a modern, clean, and readable user interface. Note: currently only Google Fonts are supported.
- Font weights: Use normal (400), medium (500), and semibold (600) for varying emphasis throughout the application.
- Use only Lucide React icons for a consistent and professional look. Do not include any emojis.
- Apply rounded corners (12-16px) to cards and other UI elements for a softer, more approachable interface.
- Implement soft shadows for layered depth and avoid harsh borders to maintain a gentle UI feel.
- Use smooth transitions (200-300ms) with easeInOut timing for subtle yet noticeable UI interactions.