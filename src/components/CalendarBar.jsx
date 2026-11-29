import { useState } from 'react';
export default function CalendarBar() {
    const oggi = new Date()
    const giorno = oggi.getDate()
    const meseCorrente = oggi.getMonth()
    const anno = oggi.getFullYear()

    // Mesi che ci sono in un Anno
    const indiceMese = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];


    // conto i Giorni che ci sono in un Mese
    const giorniNelMese = new Date(anno, meseCorrente + 1, 0).getDate();
    const giorniMese = [];
    for (let i = 1; i <= giorniNelMese; i++) {
        giorniMese.push(i);
    }



    return (
        <div className='monthCorrect'>
            {
                indiceMese.map((index) => {
                    const nomeMese = new Date(anno, index, 1).toLocaleDateString('it-IT', {
                        month: 'long',
                    })
                    const isMeseCorrente = index === meseCorrente
                    return (
                        <button key={index} style={{
                            backgroundColor: isMeseCorrente ? 'rgb(68, 139, 219)' : 'transparent',
                            color: isMeseCorrente ? 'white' : 'black',

                        }}
                        >
                            {nomeMese}
                        </button>
                    )
                })}


            <div className='dayCorrect'>
                {giorniMese.map((numeroGiorno) => {
                    const isOggi = numeroGiorno === giorno;
                    return (
                        <button
                            key={numeroGiorno}
                            style={{
                                backgroundColor: isOggi ? 'rgb(68, 139, 219)' : 'transparent',
                                color: isOggi ? 'white' : 'black',
                            }}
                        >
                            {numeroGiorno}
                        </button>
                    );
                })}
            </div>














        </div >


    )

}
