# GombePlannerAssist

**Satellite-Based Automated Building Detection and Classification System for Urban Planning in Gombe State Using Machine Learning**

A research project developed as part of a B.Sc. Computer Science degree at Gombe State University. This web application provides urban planners with an interactive tool for visualizing, filtering, and analyzing classified building data across Gombe State.

## Project Overview

GombePlannerAssist addresses the critical data gap in urban planning by providing:
- **245,254 building footprints** extracted from Google Open Buildings dataset
- **Machine learning classification** using Random Forest (99.998% accuracy)
- **Three building classes**: Residential, Commercial, and Industrial
- **Interactive web mapping** for spatial analysis and visualization

## Key Features

- Automated building classification using geometric features (area, perimeter, compactness)
- Real-time filtering by building type, size, and confidence score
- Interactive map visualization with Mapbox GL
- Data export capabilities for GIS integration
- Responsive design for desktop and mobile devices

## Technology Stack

- **Framework**: Next.js 14 with TypeScript
- **Mapping**: Mapbox GL JS
- **Machine Learning**: Random Forest (Scikit-learn)
- **Data Processing**: PapaParse for CSV streaming
- **UI Components**: shadcn/ui with Tailwind CSS

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Research Context

This project was developed under the supervision of **Mr. Abdulkadir Abubakar Lamido** at Gombe State University, in collaboration with the **Gombe State Urban Planning and Development Authority (GOSUPDA)**.

**Student**: Muhammad Tukur Muhammad (UG21/SCCS/1109)  
**Institution**: Gombe State University  
**Date**: January 2026
