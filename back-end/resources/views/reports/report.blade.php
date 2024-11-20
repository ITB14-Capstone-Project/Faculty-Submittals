<!-- resources/views/reports/report.blade.php -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel='stylesheet' href="{{ public_path('css/app.css') }}">
    <title>Generate Report</title>

</head>
  
<body>
    @if(isset($perSemester))
        <div class="report-container">
            <div class="header">
            <img src="{{ public_path('images/ccs-logo.png') }}" alt="Logo" class="logo">

                <h1>Reports Per Semester</h1>
                <p class="report-date">Generated on: {{ \Carbon\Carbon::now('Asia/Manila')->format('F j,Y @ h:i:s A') }}</p>
            </div>

            <table class="report-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>File Name</th>
                        <th>File Size</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($perSemester as $sem)
                        <tr>
                            <td>{{ $sem->id }}</td>
                            <td>{{ $sem->document_name ?? '--' }}</td>
                            <td>{{ $sem->formatted_size }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>

            <div class='footer'>
                <div class="footer-left">
                    <img src="{{ public_path('images/ccs-logo.png') }}" alt="DeptLogo" class="footer-logo">
                    <span> | CCS Department: Document Submittals Monitoring System</span>
                </div>
                <div class="footer-right">
                    <img src="{{ public_path('images/pnc-logo.png') }}" alt="UniLogo" class="footer-logo">
                    <span> | PnC(UC) Dangal ng Bayan, bringing pride and honor to the nation.</span>
                </div>
            </div>
        </div>

    @elseif(isset($document))
    
        <div class="report-container">
            <div class="header">
                <img src="{{ public_path('images/ccs-logo.png') }}" alt="Logo" class="logo">
                <h1>Reports Per Document</h1>
                <p class="report-date">Generated on: {{ \Carbon\Carbon::now('Asia/Manila')->format('F j,Y @ h:i:s A') }}</p>
            </div>

            <table class="report-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Faculty ID</th>
                        <th>Course</th>
                        <th>Full Name</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($document as $doc)
                        <tr>
                            <td>{{ $doc->id }}</td>
                            <td>{{ $doc->user_id }}</td>
                            <td>{{ $doc->course ?? '--' }}</td>
                            <td>{{ $doc->users->firstname ?? '--' }} {{ $doc->users->lastname ?? '--' }}</td>
                            <td>{{ $doc->users->email ?? '--' }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>

            <footer class="footer">
                <div class="footer-left">
                    <img src="{{ public_path('images/ccs-logo.png') }}" alt="DeptLogo" class="footer-logo">
                    <span> | CCS Department: Document Submittals Monitoring System</span>
                </div>
                <div class="footer-right">
                    <img src="{{ public_path('images/pnc-logo.png') }}" alt="UniLogo" class="footer-logo">
                    <span> | PnC(UC) Dangal ng Bayan, bringing pride and honor to the nation.</span>
                </div>
            </footer>
        </div>

    @elseif($notYetCompleted)
    
    <div class="report-container">
            <div class="header">
                <img src="{{ public_path('images/ccs-logo.png') }}" alt="Logo" class="logo">
                <h1>Reports for Not Yet Completed</h1>
                <p class="report-date">Generated on: {{ \Carbon\Carbon::now('Asia/Manila')->format('F j,Y @ h:i:s A') }}</p>
            </div>

            <table class="report-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Faculty ID</th>
                        <th>Course</th>
                        <th>Email</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($notYetCompleted as $doc)
                        <tr>
                            <td>{{ $doc->id }}</td>
                            <td>{{ $doc->teachingLoad->user_id ?? '--' }}</td>
                            <td>{{ $doc->course ?? '--' }}</td>
                            <td>{{ $doc->teachingLoad->email ?? '--' }}</td>
                            <td>{{ $doc->submittals[0]->status ?? 'Not Yet Completed' }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>

            <footer class="footer">
                <div class="footer-left">
                    <img src="{{ public_path('images/ccs-logo.png') }}" alt="DeptLogo" class="footer-logo">
                    <span> | CCS Department: Document Submittals Monitoring System</span>
                </div>
                <div class="footer-right">
                    <img src="{{ public_path('images/pnc-logo.png') }}" alt="UniLogo" class="footer-logo">
                    <span> | PnC(UC) Dangal ng Bayan, bringing pride and honor to the nation.</span>
                </div>
            </footer>
        </div>
    @endif

</body>
</html>
