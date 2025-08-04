import type { TimetableEvent } from "../data/mockEvents";

interface TimetableFilters {
  title?: string;
  intake?: string;
  participantCount?: string;
  location?: string;
  days?: string[];
}

interface HTMLExportOptions {
  events: TimetableEvent[];
  filters: TimetableFilters;
  searchTerm: string;
}

export class TimetableHTMLExporter {
  private static timeToMinutes(timeStr: string): number {
    if (!timeStr) return 0;
    const [time, period] = timeStr.split(' ');
    const [hours, minutes] = time.split(':').map(Number);
    let totalMinutes = hours * 60 + (minutes || 0);
    if (period === 'PM' && hours !== 12) totalMinutes += 12 * 60;
    if (period === 'AM' && hours === 12) totalMinutes -= 12 * 60;
    return totalMinutes;
  }

  private static getFilterSummary(filters: TimetableFilters, searchTerm: string): string {
    const activeFilters = [];
    if (filters.title) activeFilters.push(`Title: "${filters.title}"`);
    if (filters.intake) activeFilters.push(`Intake: ${filters.intake}`);
    if (filters.participantCount) activeFilters.push(`Participants: ${filters.participantCount}`);
    if (filters.location) activeFilters.push(`Location: "${filters.location}"`);
    if (filters.days && filters.days.length > 0) activeFilters.push(`Days: ${filters.days.join(', ')}`);
    if (searchTerm) activeFilters.push(`Search: "${searchTerm}"`);
    
    return activeFilters.length > 0 
      ? `<div class="filter-summary"><strong>Applied Filters:</strong> ${activeFilters.join(' | ')}</div>`
      : '<div class="filter-summary">All events shown (no filters applied)</div>';
  }

  static generateHTML({ events, filters, searchTerm }: HTMLExportOptions): string {
    const today = new Date();
    const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    
    // Group events by day and sort by time
    const eventsByDay = DAYS.reduce((acc, day) => {
      acc[day] = events
        .filter(event => event.day === day)
        .sort((a, b) => {
          const timeA = this.timeToMinutes(a.start);
          const timeB = this.timeToMinutes(b.start);
          return timeA - timeB;
        });
      return acc;
    }, {} as Record<string, TimetableEvent[]>);

    const filterSummary = this.getFilterSummary(filters, searchTerm);

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>KASCO Timetable - ${today.toLocaleDateString()}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f8fafc;
            color: #1f2937;
            line-height: 1.6;
            padding: 20px;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }
        
        .header {
            background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
            color: white;
            padding: 30px;
            text-align: center;
            position: relative;
        }
        
        .download-btn {
            position: absolute;
            top: 20px;
            right: 20px;
            background: rgba(255, 255, 255, 0.2);
            color: white;
            border: 2px solid rgba(255, 255, 255, 0.3);
            padding: 10px 20px;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            font-size: 0.9rem;
        }
        
        .download-btn:hover {
            background: rgba(255, 255, 255, 0.3);
            border-color: rgba(255, 255, 255, 0.5);
            transform: translateY(-2px);
        }
        
        .header h1 {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 10px;
        }
        
        .header p {
            font-size: 1.1rem;
            opacity: 0.9;
        }
        
        .filter-summary {
            background: #f1f5f9;
            padding: 15px 30px;
            border-bottom: 1px solid #e2e8f0;
            color: #475569;
            font-size: 0.9rem;
        }
        
        .stats {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            padding: 20px 30px;
            background: #f9fafb;
            border-bottom: 1px solid #e2e8f0;
        }
        
        .stat-card {
            text-align: center;
            padding: 15px;
            background: white;
            border-radius: 8px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .stat-number {
            font-size: 2rem;
            font-weight: bold;
            color: #2563eb;
        }
        
        .stat-label {
            font-size: 0.875rem;
            color: #6b7280;
            margin-top: 5px;
        }
        
        .timetable-content {
            padding: 30px;
        }
        
        .day-section {
            margin-bottom: 40px;
        }
        
        .day-header {
            background: #374151;
            color: white;
            padding: 15px 20px;
            border-radius: 8px 8px 0 0;
            font-size: 1.25rem;
            font-weight: 600;
        }
        
        .events-list {
            border: 1px solid #e5e7eb;
            border-top: none;
            border-radius: 0 0 8px 8px;
            overflow: hidden;
        }
        
        .event-item {
            display: grid;
            grid-template-columns: 120px 1fr 120px 100px 80px;
            gap: 15px;
            padding: 15px 20px;
            border-bottom: 1px solid #f3f4f6;
            align-items: center;
            transition: background-color 0.2s;
        }
        
        .event-item:hover {
            background-color: #f9fafb;
        }
        
        .event-item:last-child {
            border-bottom: none;
        }
        
        .event-time {
            font-weight: 600;
            color: #374151;
            font-size: 0.875rem;
        }
        
        .event-title {
            font-weight: 600;
            color: #1f2937;
            font-size: 1rem;
        }
        
        .event-lecturer {
            color: #6b7280;
            font-size: 0.875rem;
            margin-top: 2px;
        }
        
        .event-location {
            color: #2563eb;
            font-weight: 500;
            font-size: 0.875rem;
        }
        
        .event-type {
            background: #dbeafe;
            color: #1d4ed8;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 0.75rem;
            font-weight: 500;
            text-align: center;
        }
        
        .event-participants {
            color: #6b7280;
            font-size: 0.875rem;
            text-align: center;
        }
        
        .no-events {
            padding: 40px 20px;
            text-align: center;
            color: #9ca3af;
            font-style: italic;
            background: #f9fafb;
        }
        
        .footer {
            padding: 20px 30px;
            background: #374151;
            color: white;
            text-align: center;
            font-size: 0.875rem;
        }
        
        @media print {
            body {
                background: white;
                padding: 0;
            }
            .container {
                box-shadow: none;
                max-width: none;
            }
            .download-btn {
                display: none;
            }
        }
        
        @media (max-width: 768px) {
            .event-item {
                grid-template-columns: 1fr;
                gap: 10px;
            }
            
            .stats {
                grid-template-columns: repeat(3, 1fr);
                gap: 10px;
            }
            
            .download-btn {
                position: relative;
                top: auto;
                right: auto;
                margin-bottom: 10px;
                display: block;
                width: 100%;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <button class="download-btn" onclick="downloadAsImage()">Download</button>
            <h1>🎓 KASCO Timetable</h1>
            <p>Generated on ${today.toLocaleDateString()} at ${today.toLocaleTimeString()}</p>
        </div>
        
        ${filterSummary}
        
        <div class="stats">
            <div class="stat-card">
                <div class="stat-number">${events.length}</div>
                <div class="stat-label">Total Events</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${new Set(events.map(e => e.location)).size}</div>
                <div class="stat-label">Locations</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${DAYS.filter(day => eventsByDay[day].length > 0).length}</div>
                <div class="stat-label">Active Days</div>
            </div>
        </div>
        
        <div class="timetable-content">
            ${DAYS.map(day => `
                <div class="day-section">
                    <div class="day-header">📅 ${day}</div>
                    <div class="events-list">
                        ${eventsByDay[day].length > 0
                            ? eventsByDay[day].map(event => `
                                <div class="event-item">
                                    <div class="event-time">🕐 ${event.start} - ${event.end}</div>
                                    <div>
                                        <div class="event-title">${event.title}</div>
                                        <div class="event-lecturer">👨‍🏫 ${event.lecturer}</div>
                                    </div>
                                    <div class="event-location">📍 ${event.location}</div>
                                    <div class="event-type">${event.type}</div>
                                    <div class="event-participants">${event.participantCount} students</div>
                                </div>
                            `).join('')
                            : '<div class="no-events">No events scheduled for this day</div>'
                        }
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="footer">
            <p>KASCO - Timetable Management System | KDU</p>
            <p>Generated with ${events.length} events</p>
        </div>
    </div>
    
    <script>
        // Download as image using html2canvas
        function downloadAsImage() {
            // Check if html2canvas is available, if not load it dynamically
            if (typeof html2canvas === 'undefined') {
                // Load html2canvas from CDN
                const script = document.createElement('script');
                script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
                script.onload = function() {
                    createImage();
                };
                document.head.appendChild(script);
            } else {
                createImage();
            }
        }
        
        function createImage() {
            try {
                // Hide the download button temporarily
                const downloadBtn = document.querySelector('.download-btn');
                const originalDisplay = downloadBtn.style.display;
                
                downloadBtn.style.display = 'none';
                
                // Configure html2canvas options
                const options = {
                    allowTaint: true,
                    useCORS: true,
                    scrollX: 0,
                    scrollY: 0,
                    width: document.querySelector('.container').scrollWidth,
                    height: document.querySelector('.container').scrollHeight,
                    backgroundColor: '#f8fafc',
                    scale: 2 // Higher quality image
                };
                
                html2canvas(document.querySelector('.container'), options).then(canvas => {
                    // Restore button visibility
                    downloadBtn.style.display = originalDisplay;
                    
                    // Create download link
                    const link = document.createElement('a');
                    link.download = 'KASCO-Timetable-${today.toISOString().split('T')[0]}.png';
                    link.href = canvas.toDataURL('image/png', 1.0);
                    
                    // Trigger download
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    
                    console.log('Timetable image downloaded successfully!');
                }).catch(error => {
                    // Restore button visibility on error
                    downloadBtn.style.display = originalDisplay;
                    
                    console.error('Error generating image:', error);
                    alert('Failed to generate image. Please try again.');
                });
            } catch (error) {
                console.error('Error in image generation:', error);
                alert('Image generation failed. Please try again.');
            }
        }
        
        // Page load event
        window.addEventListener('load', function() {
            console.log('Timetable loaded successfully!');
        });
    </script>
</body>
</html>`;
  }

  static async downloadHTML(options: HTMLExportOptions): Promise<void> {
    try {
      console.log('Starting HTML download generation...');
      console.log('Events count:', options.events.length);
      
      const htmlContent = this.generateHTML(options);
      console.log('HTML content generated successfully, length:', htmlContent.length);
      
      // Create blob and URL
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      console.log('Blob and URL created successfully');
      
      // Open in new tab
      const newWindow = window.open(url, '_blank');
      
      if (!newWindow) {
        console.log('Popup blocked, using direct download...');
        // Fallback: Direct download if popup blocked
        const downloadLink = document.createElement('a');
        downloadLink.href = url;
        downloadLink.download = `KASCO-Timetable-${new Date().toISOString().split('T')[0]}.html`;
        downloadLink.target = '_blank';
        downloadLink.rel = 'noopener noreferrer';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        alert('Timetable downloaded! You can also print it as PDF from your browser.');
      } else {
        console.log('New tab opened successfully');
        newWindow.focus();
      }
      
      // Cleanup
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error('Error generating timetable download:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      alert(`Failed to generate timetable: ${errorMessage}. Please try again.`);
    }
  }
}
