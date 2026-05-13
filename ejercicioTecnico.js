class Invoice {
    constructor(date,monthlyFee ) {
        this.date = date;
        this.monthlyFee = monthlyFee;
        this.calls = [];
    }

    addCall(call) {
        this.calls.push(call);
    }

    getTotal(month) {
        let cost = this.monthlyFee;

        for (const call of this.calls) {
            if (call.isFromMonth(month)) {
                cost += call.getCost();
            }
        }

        return cost;
    }

    getCallsByMonth(month) {
        const callsOfMonth = [];

        for (const call of this.calls) {
            if (call.isFromMonth(month)) {
                callsOfMonth.push(call);
            }
        }

        return callsOfMonth;
    }

    getInvoiceMonth(month) {
        if (month < 1 || month > 12) {
            throw new Error("El mes debe estar entre 1 y 12");
        }

        const monthCalls = this.getCallsByMonth(month);
        let localSubtotal = 0;
        let nonLocalSubtotal = 0;

        console.log(`Factura del mes ${month}`);
        console.log(`Abono mensual: ${this.monthlyFee}\n`);

        for (const call of monthCalls) {
            const cost = call.getCost();

            console.log(call.getDetail());
            console.log(`Costo: ${cost}\n`);

            if (call instanceof LocalCall) {
                localSubtotal += cost;
            } else {
                nonLocalSubtotal += cost;
            }
        }

        console.log(`Subtotal llamadas locales: ${localSubtotal}`);
        console.log(`Subtotal llamadas nacionales e internacionales: ${nonLocalSubtotal}`);
        console.log(`Total: ${this.monthlyFee + localSubtotal + nonLocalSubtotal}`);
    }
    
}

class Call {
    constructor (date,duration) {
        this.date = date;
        this.duration = duration;
    }

    isFromMonth(month) {
        const callMonth = new Date(`${this.date}T00:00:00`).getMonth() + 1;
        return callMonth === month;
    }

    getCost() {
        throw new Error("Debe implementarse en una clase hija");
    }

    getDetail() {
        throw new Error("Debe implementarse en una clase hija");
    }
}

class LocalCall extends Call{
    constructor(date, time, duration) {
        super(date, duration);
        this.time = time;
    }

    getCost () {
        if (isBusinessDay(this.date) && isBusinessHours(this.time)) {
            return this.duration * 0.20
        } else {
            return this.duration * 0.10
        }
    }

    getDetail() {
        return `Llamada local - Fecha: ${this.date} - Hora: ${this.time} - Duracion: ${this.duration} minutos`;
    }
}

class NationalCall extends Call{
    constructor (date, destination, duration) {
        super(date, duration);
        this.destination = destination;
    }

    getCost () {
        const COST_DESTINATION = {
            buenosaires: 0.30,
            cordoba: 0.40,
            mendoza: 0.50
        };

        if (!COST_DESTINATION[this.destination]) {
            throw new Error(`Localidad invalida: ${this.destination}`);
        }

        return this.duration * COST_DESTINATION[this.destination];

    }

    getDetail() {
        return `Llamada nacional - Fecha: ${this.date} - Destino: ${this.destination} - Duracion: ${this.duration} minutos`;
    }
}

class InternationalCall extends Call {
    constructor (date, country, duration) {
        super(date, duration);
        this.country = country;

    }

    getCost () {
        const COST_COUNTRY = {
            brasil: 1,
            chile: 1.50,
            venezuela: 3
        }

        if (!COST_COUNTRY[this.country]) {
            throw new Error(`Pais invalido: ${this.country}`);
        }

        return this.duration * COST_COUNTRY[this.country];
    }

    getDetail() {
        return `Llamada internacional - Fecha: ${this.date} - Pais: ${this.country} - Duracion: ${this.duration} minutos`;
    }
}

function isBusinessDay(date) {
  const callDate = new Date(`${date}T00:00:00`);
  const day = callDate.getDay();
  return day >= 1 && day <= 5;
}

function isBusinessHours(time) {
  const [hours, minutes] = time.split(":").map(Number);
  const totalMinutes = hours * 60 + minutes;
  return totalMinutes >= 8 * 60 && totalMinutes < 20 * 60;
}

const invoice = new Invoice("2026", 3000);

invoice.addCall(new LocalCall("2026-05-10", "10:30", 20));
invoice.addCall(new LocalCall("2026-05-12", "10:30", 20));
invoice.addCall(new NationalCall("2026-05-15", "cordoba", 10));
invoice.addCall(new InternationalCall("2026-06-03", "chile", 5));

invoice.getInvoiceMonth(5);
