<!-- resources/views/reports/report.blade.php -->
<!DOCTYPE html>
<html>
<head>
    <title>Report</title>
</head>
<body>
    <h1>Report Title</h1>
    <p>Generated on: {{ \Carbon\Carbon::now()->format('d-m-Y') }}</p>

    <table>
        <thead>
            <tr>
                <th>User ID</th>
                <th>Submitted By</th>
                <th>Course Code</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($data as $item)
                <tr>
                    <td>{{ $item->user_id }}</td>
                    <td>{{ $item->submitted_by }}</td>
                    <td>{{ $item->course_code }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
