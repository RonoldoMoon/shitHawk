function resize()
{
  var wrapper = $get('wrapper');
  if(window.innerHeight > gMinHeight)
    wrapper.style.height = window.innerHeight + 'px';

  var dialogbg = $get('dialogbg');
  dialogbg.style.width = window.innerWidth + 'px';
  if(window.innerHeight > gMinHeight)
    dialogbg.style.height = window.innerHeight + 'px';

  var toolbar = $get('toolbar');
  var menuCol = $get('menuCol');
  if(window.innerHeight > gMinHeight)
    menuCol.style.height = (window.innerHeight - toolbar.offsetHeight) + 'px';

  var mainCol = $get('mainCol');
  if(window.innerHeight > gMinHeight)
    mainCol.style.height = (window.innerHeight - toolbar.offsetHeight) + 'px';

  var mainCalHdr = $get('mainCalHdr');
  var calToolBar = $get('calToolBar');
  var monthCals = $get('monthCals');
  monthCals.style.height = (mainCol.offsetHeight - calToolBar.offsetHeight - mainCalHdr.offsetHeight) + 'px';

  if($get('monthCals').offsetWidth > 0)
  {
    showMonths();
  }

  var calSectionHead = $get('calSectionHead');
  var daySchedTop = $get('daySchedTop');

  var eventHdr = $get('eventHdr');
  if(eventHdr.offsetHeight > 0)
  {
    var mainEventHdr = $get('mainEventHdr');
    var eventSpecific = $get('eventSpecific');
    var eventTab = $get('eventTab');
    eventSpecific.style.height = (mainCol.offsetHeight - eventHdr.offsetHeight -
                                                         mainEventHdr.offsetHeight -
                                                         eventTab.offsetHeight) + 'px';

    $get('destFS').style.height = (eventSpecific.offsetHeight - 18) + 'px';
    $get('destWrapper').style.height = (eventSpecific.offsetHeight -31) + 'px';
  }

  var calDay = $get('calDay');
  if(true)
  {
    calDay.style.height = 'auto';
    calDay.style.top    = 'auto';
    calDay.style.left   = 'auto';
    calDay.style.width  = 'auto';
  }

  $get('eventsBefore').style.display = 'none';
  $get('eventsBefore').style.left = (calDay.offsetLeft + 16) + 'px';
  $get('eventsBefore').style.top = calDay.offsetTop + 'px';

  $get('eventsAfter').style.display = 'none';
  $get('eventsAfter').style.left = (calDay.offsetLeft + 16) + 'px';
  $get('eventsAfter').style.top = ((calDay.offsetTop + calDay.offsetHeight) - 8) + 'px';
  return;
}
alert("loaded");
//const collection = document.getElementsByTagName("link");
const collection = document.querySelectorAll('link');

collection.forEach(myFunction);

function myFunction(item, index)  {

	alert(index);

	if ( item.getAttribute("rel") == "shortcut icon" )  {

		alert("works");
	}
}
