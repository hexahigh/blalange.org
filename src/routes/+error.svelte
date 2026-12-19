<script>
  import { page } from "$app/state";
  import { fly } from "svelte/transition";

  let error = $derived(page.error);
  let status = $derived(page.status);

  console.error(error);

  const statusArray = $derived(Array.from(String(status)));
  const spanIds = $derived(statusArray.map((_, i) => `span-${i}`));

  let errorHeader = $derived.by(() => {
    switch (status) {
      case 401:
        return "Du er ikke innlogget";
      case 403:
        return "Du har ikke tilgang";
      case 404:
        return "Siden ble ikke funnet";
      case 406:
        return "Ikke akseptert";
      case 410:
        return "Borte for godt";
      case 418:
        return "Jeg er en tekopp";
      case 429:
        return "Woah, ro deg ned!";
      case 451:
        return "Utilgjengelig av juridiske årsaker";
      case 500:
        return "Intern serverfeil";
      default:
        return "uhhhh...";
    }
  });

  let errorText = $derived.by(() => {
    switch (status) {
      case 401:
        return "Du må logge inn for å få tilgang til denne siden.";
      case 403:
        return "Du har ikke tilgang til denne siden.";
      case 404:
        return "Siden du leter etter finnes tydeligvis ikke.";
      case 406:
        return "Det her er helt uakseptabelt! Vi kunne ikke returnere det nettleseren din ba om.";
      case 410:
        return "Siden du leter etter har blitt fjernet permanent.";
      case 418:
        return "Jeg er en tekopp, ikke en kaffekopp! ☕️";
      case 429:
        return "Du har sendt for mange forespørsler på kort tid. Vennligst prøv igjen senere.";
      case 451:
        return "Siden du leter etter er utilgjengelig av juridiske årsaker.";
      case 500:
        return "Noe gikk galt på vår side. Vennligst prøv igjen senere.";
      default:
        return "Feilen du støttet på er såpass uvanlig at vi ikke har en egen feilmelding for den. Prøv igjen senere?";
    }
  });
</script>

<div class="relative w-full min-h-screen flex justify-center flex-col">
  <section class="bg-base-100">
    <div class="py-8 px-4 mx-auto max-w-(--breakpoint-xl) lg:py-16 lg:px-6">
      <div class="mx-auto max-w-(--breakpoint-sm) text-center">
        <h1 class="mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-m-secondary">
          {#each statusArray as s, i}
            <span id={spanIds[i]} in:fly={{ duration: 300, delay: i * 50 }}>
              {s}
            </span>
          {/each}
        </h1>
        <p class="mb-4 text-3xl tracking-tight font-bold text text-base-content md:text-4xl">
          {errorHeader}
        </p>
        <p class="mb-4 text-lg font-light text-base-content/70">
          {errorText}
        </p>
        <a
          href="/"
          class="inline-flex text-m-secondary-text bg-m-secondary hover:bg-m-secondary/80 focus:ring-4 focus:outline-none focus:ring-m-secondary/45 font-medium rounded-lg text-sm px-5 py-2.5 text-center my-4"
          >Tilbake til hjemsiden</a
        >
      </div>
    </div>
  </section>
</div>
