"use client"

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import about from '../modules/About.module.css'
import support from '../modules/Support.module.css'

export default function DonateForm() {

    const [selectedAmt, setSelectedAmt] = useState<string>();
    const [selectedFreq, setSelectedFreq] = useState<string>();
    const [showError, setShowError] = useState(false);
    const router = useRouter();

    const getLink = (amt:any, freq:any) => {
        switch (`${amt}-${freq}`) {
            case '10-one-time':
                return 'https://donate.stripe.com/9AQdTofRFeYI0U0bIJ';
            case '50-one-time':
                return 'https://donate.stripe.com/eVa02ycFt9EofOUdQS';
            case '100-one-time':
                return 'https://donate.stripe.com/9AQ3eK6h5aIsdGMeUX';
            case '500-one-time':
                return 'https://donate.stripe.com/8wMeXs48X3g07io9AE';
            case '10-monthly':
                return 'https://buy.stripe.com/7sI3eKdJx5o88msaEJ';
            case '50-monthly':
                return 'https://buy.stripe.com/aEU5mS7l9cQA0U0cMS';
            case '100-monthly':
                return 'https://buy.stripe.com/bIY3eKdJxeYI0U03cj';
            case '500-monthly':
                return 'https://buy.stripe.com/9AQ4iObBp9Eo6ek14c';
            case '10-annual':
                return 'https://buy.stripe.com/9AQdTo48XdUE328bIR';
            case '50-annual':
                return 'https://buy.stripe.com/6oEg1w48XcQAbyE4gq';
            case '100-annual':
                return 'https://buy.stripe.com/cN2dToaxl9Eo5ag8wH';
            case '500-annual':
                return 'https://buy.stripe.com/dR6dTo6h5bMwcCI14g';
            default:
                return 'https://donate.stripe.com/bIYcPk48XbMw9qw14h';
        }
    }

    const handleDonate = () => {
        if (selectedAmt && selectedFreq) {
            const path = getLink(selectedAmt, selectedFreq);
            setShowError(false);
            router.push(path);
        } else {
            setShowError(true);
        }
    }

    return (
        <div className={support["donate-form"]}>
            <div className={support["form-rows"]}>
                <div className={support["donate-amt"]}>
                    <div className={support["h2"]}>
                        Donation Amount:
                    </div>
                    <div className={support["donate-amt-row"]}>
                        {['10', '50', '100', '500', 'other'].map((amount, index, arr) => (
                            <button
                                key={amount}
                                className={`
                                                ${support['donate-amt-button']} 
                                                ${
                                                    index === 0
                                                        ? support['first-button']
                                                        : index === arr.length - 1
                                                        ? support['last-button']
                                                        : ''
                                                } 
                                                ${selectedAmt === amount ? support['selected-button'] : ''}
                                            `}
                                onClick={() => setSelectedAmt(amount)}
                            >
                                {amount === 'other' ? 'other' : `$${amount}`}
                            </button>
                        ))}
                    </div>
                </div>
                <div className={support["donate-freq"]}>
                    <div className={support["h2"]}>
                        Donation Frequency:
                    </div>
                    <div className={support["donate-freq-row"]}>
                        {['one-time', 'monthly', 'annual'].map((frequency, index, arr) => (
                            <button
                                key={frequency}
                                className={`
                                                ${support['donate-freq-button']} 
                                                ${
                                                    index === 0
                                                        ? support['first-button']
                                                        : index === arr.length - 1
                                                        ? support['last-button']
                                                        : ''
                                                } 
                                                ${selectedFreq === frequency ? support['selected-button'] : ''}
                                            `}
                                onClick={() => setSelectedFreq(frequency)}
                            >
                                {frequency}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            {showError && (
                <div className={support["legal-paragraph"]}>
                    Please select both a donation amount and frequency.
                </div>
            )}
            <div className={support["button-frame"]}>
                <button onClick={handleDonate} className={support["button"]} style={{ padding: '1.3888888889vw 2.0833333333vw', border: 'none' }}>
                    <div className={support["button-text"]}>
                        donate
                    </div>
                </button>
            </div>
        </div>
    )
}
