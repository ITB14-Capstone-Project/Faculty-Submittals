<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generate Report</title>
    <style>
        /* General Styles */
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            color: #333;
        }

        .report-container {
            padding: 5px;
            border: 1px solid #ddd;
            border-radius: 8px;
            background-color: #f9f9f9;
            width: 100%;
        }

        .header {
            text-align: center;
            margin-bottom: 20px;
        }

        .header .logo {
            max-height: 80px;
            margin-bottom: 10px;
        }

        .header h1 {
            margin: 0;
            font-size: 24px;
            color: #444;
        }

        .header .report-date {
            font-size: 14px;
            color: #777;
        }

        .report-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
            font-size: 10px;
        }

        .report-table th,
        .report-table td {
            border: 1px solid #ddd;
            padding: 2px 4px;
            text-align: left;
        }

        .report-table th {
            background-color: rgb(244, 121, 58);
            color: white;
            text-transform: uppercase;
        }

        .report-table tr:nth-child(even) {
            background-color: #f2f2f2;
        }

        .footer {
            margin-top: 40px;
            padding-top: 10px;
            border-top: 1px solid #ddd;
        }

        .footer .footer-logo {
            width: 2rem;
        }

        .footer-left,
        .footer-right {
            font-size: 8px;
        }
    </style>
</head>

<body>
    @if (isset($perSemester))
        <div class="report-container">
            <div class="header">
                <img src="{{ public_path('images/ccs-logo.png') }}" alt="Logo" class="logo">
                <h1>Reports Per Semester</h1>
                <p class="report-date">Generated on: {{ \Carbon\Carbon::now('Asia/Manila')->format('F j, Y @ h:i:s A') }}
                </p>
            </div>
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Semester</th>
                        <th>Academic Year</th>
                        <th>Faculty Name</th>
                        <th>Course</th>
                        <th>Document Name</th>
                        <th>Document Description</th>
                        <th>File Format</th>
                        <th>Due Date</th>
                        <th>Assigned By</th>
                        <th>Approved By</th>
                        <th>Approved Date</th>
                        <th>Status</th>
                        <th>Resubmission Message</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($perSemester as $sem)
                        <tr>
                            <td>{{ $sem->setDocumentData->semester }}</td>
                            <td>{{ $sem->setDocumentData->start_year . '-' . $sem->setDocumentData->end_year }}</td>
                            <td>{{ $sem->user->lastname }}, {{ $sem->user->firstname }} {{ $sem->user->middlename }}
                            </td>
                            <td>{{ $sem->setDocumentData->course }}</td>
                            <td>{{ $sem->setDocumentData->document_name }}</td>
                            <td>{{ $sem->setDocumentData->document_description }}</td>
                            <td>{{ $sem->setDocumentData->file_format }}</td>
                            <td>{{ $sem->setDocumentData->due_date }}</td>
                            <td>{{ $sem->setDocumentData->assigned_by }}</td>
                            <td>{{ $sem->approved_by }}</td>
                            <td>{{ $sem->approved_date }}</td>
                            <td>{{ $sem->status }}</td>
                            <td>{{ $sem->resubmission_message }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    @elseif (isset($documents))
        <div class="report-container">
            <div class="header">
                <img src="{{ public_path('images/ccs-logo.png') }}" alt="Logo" class="logo">
                <h1>Reports Per Document</h1>
                <p class="report-date">Generated on:
                    {{ \Carbon\Carbon::now('Asia/Manila')->format('F j, Y @ h:i:s A') }}</p>
            </div>
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Document Name</th>
                        <th>Document Description</th>
                        <th>Course</th>
                        <th>Handled By</th>
                        <th>Due Date</th>
                        <th>Academic Year</th>
                        <th>Semester</th>
                        <th>Status</th>
                        <th>Approved Date</th>
                        <th>Resubmission Message</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($documents as $document)
                        <tr>
                            <td>{{ $document->document_name }}</td>
                            <td>{{ $document->document_description }}</td>
                            <td>{{ $document->course }}</td>
                            <td>{{ $document->users->lastname . ', ' . $document->users->firstname . ', ' . $document->users->middlename }}
                            </td>
                            <td>{{ $document->due_date }}</td>
                            <td>{{ $document->start_year . '-' . $document->end_year }}</td>
                            <td>{{ $document->semester }}</td>
                            @if ($document->submittals->isEmpty())
                                <td>Not yet submitted</td>
                                <td>--</td>
                                <td>--</td>
                            @else
                                @foreach ($document->submittals as $submittal)
                                    <td>{{ $submittal->status ?? 'Not yet submitted' }}</td>
                                    <td>{{ $submittal->approved_date ?? '--' }}</td>
                                    <td>{{ $submittal->resubmission_message ?? '--' }}</td>
                                @endforeach
                            @endif
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    @elseif ($notYetCompleted)
        <div class="report-container">
            <div class="header">
                <img src="{{ public_path('images/ccs-logo.png') }}" alt="Logo" class="logo">
                <h1>Reports for Not Yet Completed</h1>
                <p class="report-date">Generated on:
                    {{ \Carbon\Carbon::now('Asia/Manila')->format('F j, Y @ h:i:s A') }}</p>
            </div>
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Faculty ID</th>
                        <th>Course</th>
                        <th>Email</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($notYetCompleted as $doc)
                        <tr>
                            <td>{{ $doc->teachingLoad->user_id ?? '--' }}</td>
                            <td>{{ $doc->course ?? '--' }}</td>
                            <td>{{ $doc->teachingLoad->email ?? '--' }}</td>
                            <td>{{ $doc->submittals[0]->status ?? 'Not Yet Completed' }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    @endif

    <footer class="footer">
        <table>
            <tr>
                <div class="footer-left">
                    <img src="{{ public_path('images/ccs-logo.png') }}" alt="DeptLogo" class="footer-logo">
                    <span>CCS Department: Document Submittals Monitoring System</span>
                </div>
            </tr>
            <tr>
                <div class="footer-right">
                    <img src="{{ public_path('images/pnc-logo.png') }}" alt="UniLogo" class="footer-logo">
                    <span>PnC(UC): Dangal ng Bayan</span>
                </div>
            </tr>
        </table>
    </footer>
</body>

</html>
