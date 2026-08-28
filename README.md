# Sklepik - aplikacja demo (AI dla testerow)

Prosta aplikacja (Node/Express: REST API + kilka stron), ktora sluzy jako wspolny
cel testow w artykule "AI dla testerow" na blogu JSystems.

## Uruchomienie

    npm install
    npm start        # http://localhost:3100

## Co jest w srodku

- `server.js`, `public/` - aplikacja (REST API + strony)
- `postman/` - kolekcja Postmana (uruchom `newman run postman/sklepik_collection.json`)
- `frontend_cypress/` - testy E2E Cypress (`npx cypress run`)
- `perf/` - testy wydajnosciowe k6 i Artillery
- `deadlink/` - wlasny DeadLink checker
- `.github/workflows/ci.yml` - pipeline uruchamiajacy testy API przy kazdym pushu

Uwaga dydaktyczna: aplikacja celowo zawiera blad (zamowienie na 0 sztuk jest
przyjmowane) oraz kilka martwych linkow - do cwiczen z testowania.

Artykul: https://jsystems.pl/blog
