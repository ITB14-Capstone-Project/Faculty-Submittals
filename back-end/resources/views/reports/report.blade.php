<!-- resources/views/reports/report.blade.php -->
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generate Report</title>
    <style>
                body {
                    font-family: 'Arial', sans-serif;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                    min-height: 100vh;
                }

                .report-container {
                    width: 90%; 
                    max-width: 1200px;
                    margin: 20px auto;
                    background-color: #ffffff;
                    padding: 30px;
                    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
                    border-radius: 10px;
                    flex-grow: 1;
                }

                .header {
                    text-align: center;
                    margin-bottom: 30px;
                }

                .header .logo {
                    max-width: 150px; 
                    margin-bottom: 15px;
                }

                .header h1 {
                    font-size: 36px;
                    color: rgb(244, 121, 58);
                    margin-bottom: 15px;
                }

                .report-date {
                    font-size: 16px;
                    color: #555;
                    text-align: right;
                    margin-top: -10px;
                }

                .report-table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 20px;
                    font-size: 16px;
                }

                .report-table th, .report-table td {
                    padding: 12px 20px;
                    text-align: left;
                    border: 1px solid #ddd;
                    font-weight: normal;
                }

                .report-table th {
                    background-color: #f7f7f7;
                    color: #333;
                    font-weight: bold;
                }

                .report-table td {
                    background-color: #fff;
                    color: #333;
                }

                .report-table tr:nth-child(even) {
                    background-color: #fafafa;
                }

                .report-table tr:hover {
                    background-color: #f1f1f1;
                }

                footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    background-color: rgb(244, 121, 58);
                    color: white;
                    padding: 15px 20px;
                    font-size: 14px;
                    margin-top: 30px;
                    border-radius: 8px;
                }

                .footer-left, .footer-right {
                    display: inline-block;
                    vertical-align: middle;
                }

                .footer-logo {
                    max-width: 60px;
                    margin-right: 10px;
                }

                img.img-fluid {
                    max-width: 100%;
                    height: auto;
                }

    <style>
</head>
  
<body>
    @if(isset($perSemester))
        <div class="report-container">
            <div class="header">
                <img src="{{ asset('images/ccs-logo.png') }}" alt="Logo" class="logo">
                <h1>Reports Per Semester</h1>
                <p class="report-date">Generated on: {{ \Carbon\Carbon::now('Asia/Manila')->format('F j,Y') }}</p>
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
                            <td>{{ $sem->size . ' MB ' }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>

            <footer>
                <div class="footer-left">
                    <!-- Use absolute URL for image paths in footer as well -->
                    <img src="{{ asset('images/css-logo.png') }}" alt="DeptLogo" class="footer-logo">
                    <span> | CCS Department: Document Submittals Monitoring System</span>
                </div>
                <div class="footer-right">
                    <img src="{{ asset('images/pnc_logo.png') }}" alt="UniLogo" class="footer-logo">
                    <span> | PnC(UC) Dangal ng Bayan, bringing pride and honor to the nation.</span>
                </div>
            </footer>
        </div>

    @elseif(isset($document))
    
        <div class="report-container">
            <div class="header">
                <!-- Use absolute URL for image paths to ensure they load in PDF generation -->
                <img src="{{ asset('images/ccs-logo.png') }}" alt="Logo" class="logo">
                <h1>Reports Per Document</h1>
                <p class="report-date">Generated on: {{ \Carbon\Carbon::now('Asia/Manila')->format('d-m-Y H:i:s') }}</p>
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

            <footer>
                <div class="footer-left">
                    <!-- Use absolute URL for image paths in footer as well -->
                    <img src="{{ asset('images/dept_logo.png') }}" alt="DeptLogo" class="footer-logo">
                    <span> | CCS Department: Document Submittals Monitoring System</span>
                </div>
                <div class="footer-right">
                    <img src="{{ asset('images/uni_logo.png') }}" alt="UniLogo" class="footer-logo">
                    <span> | PnC(UC) Dangal ng Bayan, bringing pride and honor to the nation.</span>
                </div>
            </footer>
        </div>

    @endif

</body>
</html>
