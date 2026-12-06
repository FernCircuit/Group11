//IST 256 GROUP 11 FALL 2026 PROJECT
//Last Verified: 12/6/2026 - everything works/no errors
//----------materials-search.js file----------
// This page facilitates filtering and sorting for materials.html
//----------------------------------
//JQUERY SEARCH FUNCTION
$(document).ready(function(){
    //search filter
    $('#material-search').on('input keyup', function(event){
        event.preventDefault();
        var value=$(this).val().toLowerCase();
        $('table tbody tr').each(function(){
            var $row = $(this);
            var idText = $row.find('td:nth-child(1)').text().toLowerCase();
            var nameText = $row.find('td:nth-child(2)').text().toLowerCase();
            var categoryText = $row.find('td:nth-child(3)').text().toLowerCase();
            var matchFound = (nameText.indexOf(value) > -1 || categoryText.indexOf(value) > -1);
            
            if(matchFound){
                $row.show();
            }else{
                $row.hide();
            }
        });
    });
    //sort ascending
    $('.table-header').on('click', '.icon-button', function(event){
        var $button = $(this);
        if($button.find('img[src*="arrow_up"]').length > 0) {
            var rows=$('table tbody tr').get();
            rows.sort(function(a,b){
                var keyA = $(a).find('td:nth-child(2)').text().toLowerCase();
                var keyB = $(b).find('td:nth-child(2)').text().toLowerCase();
                return keyA.localeCompare(keyB);
            });
        $.each(rows,function(index,row){
            $('table tbody').append(row);
        });
     }
 });
    // sort descending
    $('.table-header').on('click', '.icon-button',function(event){
        event.preventDefault();
        var $button = $(this);
        if($button.find('img[src*="arrow_down"]').length > 0){
            var rows=$('table tbody tr').get();
            rows.sort(function(a,b){
                var keyA = $(a).find('td:nth-child(2)').text().toLowerCase();
                var keyB = $(b).find('td:nth-child(2)').text().toLowerCase();
                return keyB.localeCompare(keyA);
            });
            
        $.each(rows, function(index,row){
            $('table tbody').append(row);
            });
        }
    });
});

