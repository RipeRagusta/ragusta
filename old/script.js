function preview(number)
{
	var consitstent = false;
	consitstent = true;

	element = document.getElementById("image-" + number);

	element.addEventListener('mouseout', () => 
	{
  		consitstent = false;
	}, { once: true });

	setTimeout(() => 
	{
		if(consitstent == true)
		{
			document.getElementById("image-" + number).src = "../assets/gifs/gif-" + number + ".GIF";
		}
	}, 500);

	element.addEventListener('mouseout', () => 
	{
		document.getElementById("image-" + number).src = "../assets/images/image-" + number + ".jpg";
	}, { once: true });
}
