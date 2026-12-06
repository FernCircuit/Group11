//IST 256 GROUP 11 FALL 2026 PROJECT
//Last Verified: 12/6/2026 - everything works/no errors
//----------cancellations-search.js file----------
// This page facilitates filtering and sorting for cancellations.html
//----------------------------------
// JQUERY SEARCH & SORT FOR CANCELLATIONS (cancellations.html)
$(document).ready(function() { //wait for page and get speaker table and searchbar
    var $tableBody = $('#speaker-table-body');//assign to variables
    var $search = $('#speaker-search');
    //FUNCTION UPDATE RESULTS
    function updateResults() {
        var value = $search.val().toLowerCase().trim();//grab text from user, convert to lowercase, and trim spaces
        var $rows = $tableBody.find('tr.speaker-row');//find all rows matching speaker-row
        var visibleCount = 0;//initialize counter
        $rows.each(function() {//for each row check the text
            var $row = $(this);
            var matches = $row.text().toLowerCase().indexOf(value) !== -1;//log which ones match (-1 returns true)
            $row.toggle(matches);//show the matches if true
            if (matches) { visibleCount++; }//increment counter
        });
        $('#cancellation-result-count').text('Results: ' + visibleCount);
        $('#cancellation-no-results').prop('hidden', $rows.length === 0 || visibleCount > 0);
    }
    //TRIGGER LIVE TYPING
    $search.on('input', updateResults);//input listener
    $('.table-header').on('click', '.icon-button', function(event) {
        event.preventDefault();//stops browser default validity checks
        var $button = $(this);
        var rows = $tableBody.find('tr.speaker-row').get();//find all speaker-rows
        if (rows.length === 0) return;
        var ascending = $button.find('img[src*="arrow_up"]').length > 0;//these determine what arrow is showing
        var descending = $button.find('img[src*="arrow_down"]').length > 0;//up or down arrow
        if (ascending || descending) {
            rows.sort(function(a, b) {
                var keyA = $(a).find('td:nth-child(2)').text().toLowerCase();
                var keyB = $(b).find('td:nth-child(2)').text().toLowerCase();
                return ascending ? keyA.localeCompare(keyB) : keyB.localeCompare(keyA);
            });
            $.each(rows, function(index, row) {
                $tableBody.append(row);
            });
        }
    });
    //call function to update
    updateResults();
});
