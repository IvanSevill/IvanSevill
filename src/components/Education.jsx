import React from 'react';
import { motion as Motion } from 'framer-motion';
import { GraduationCap, Award, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Education = () => {
    const { t } = useTranslation();

    const education = [
        {
            degree: t('education.degree'),
            institution: t('education.university'),
            period: t('education.degreePeriod'),
            details: [
                t('education.degreeField'),
                t('education.degreeFocus')
            ]
        }
    ];

    const certifications = [
        {
            title: t('education.dataScience'),
            issuer: "Cisco Networking Academy",
            date: "27/12/2025"
        },
        {
            title: t('education.networks'),
            issuer: "Cisco Networking Academy",
            date: "29/12/2025"
        },
        {
            title: t('education.computerSecurity'),
            issuer: "Cisco Networking Academy",
            date: "29/12/2025"
        }
    ];

    return (
        <section id="education" className="section">
            <div className="container">
                <Motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('education.title')}</h2>
                    <div className="w-20 h-1 bg-[var(--accent-primary)] mx-auto rounded-full"></div>
                </Motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {/* Education Column */}
                    <div className="flex flex-col">
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <GraduationCap className="text-[var(--accent-primary)]" /> {t('education.education')}
                        </h3>
                        <div className="flex flex-col gap-4 flex-1">
                            {education.map((edu, index) => (
                                <Motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="card group hover:border-[var(--accent-primary)] flex-1"
                                >
                                    <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                                        <h4 className="text-xl font-bold group-hover:text-[var(--accent-primary)] transition-colors">{edu.degree}</h4>
                                        <span className="text-xs bg-white/10 px-2 py-1 rounded text-nowrap ml-2">{edu.period}</span>
                                    </div>
                                    <h5 className="text-lg text-gray-400 mb-4">{edu.institution}</h5>
                                    <ul className="text-gray-300 text-sm list-disc list-inside">
                                        {edu.details.map((detail, i) => (
                                            <li key={i}>{detail}</li>
                                        ))}
                                    </ul>
                                </Motion.div>
                            ))}
                            <ul className="card py-4 px-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                                <li className="flex items-center gap-3 font-bold text-lg">
                                    <Languages size={20} className="text-[var(--accent-primary)]" /> {t('education.languages')}
                                </li>
                                <li className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
                                    <span><strong>{t('education.spanish')}</strong> <span className="text-gray-400">· {t('education.native')}</span></span>
                                    <span><strong>{t('education.english')}</strong> <span className="text-gray-400">· C1</span></span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Certifications Column */}
                    <div className="flex flex-col">
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                            <Award className="text-[var(--accent-complement)]" /> {t('education.certifications')}
                        </h3>
                        <div className="flex flex-col gap-4">
                            {certifications.map((cert, index) => (
                                <Motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="card py-4 px-6 flex flex-wrap items-center justify-between gap-2 hover:bg-white/5 transition-colors"
                                >
                                    <div className="min-w-0">
                                        <h4 className="font-bold text-lg mb-1">{cert.title}</h4>
                                        <p className="text-sm text-gray-400">{cert.issuer}</p>
                                    </div>
                                    <span className="text-xs text-gray-500 border border-gray-700 px-2 py-1 rounded">{cert.date}</span>
                                </Motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
