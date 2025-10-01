/**
 * FitCoach Pro - AI Assistant JavaScript
 * Author: FitCoach Pro Team
 * Version: 1.0
 */

document.addEventListener('DOMContentLoaded', function() {
    initAiAssistant();
});

function initAiAssistant() {
    const chatContainer = document.getElementById('aiChatContainer');
    const chatMessages = document.getElementById('aiChatMessages');
    const chatForm = document.getElementById('aiChatForm');
    const chatInput = document.getElementById('aiChatInput');
    const chatButton = document.getElementById('aiChatButton');
    
    if (!chatContainer || !chatMessages || !chatForm || !chatInput || !chatButton) return;
    
    // Initial messages
    const initialMessages = [
        {
            sender: 'ai',
            message: '¡Hola! Soy tu asistente virtual de fitness. ¿En qué puedo ayudarte hoy?',
            options: [
                '¿Cómo puedo perder peso?',
                '¿Qué suplementos me recomiendas?',
                '¿Cómo mejorar mi resistencia?',
                'Quiero aumentar masa muscular'
            ]
        }
    ];
    
    // Add initial messages
    initialMessages.forEach(msg => {
        addMessage(msg.sender, msg.message, msg.options);
    });
    
    // Handle form submission
    chatForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const message = chatInput.value.trim();
        
        if (message === '') return;
        
        // Add user message
        addMessage('user', message);
        
        // Clear input
        chatInput.value = '';
        
        // Disable input while "AI" is "thinking"
        chatInput.disabled = true;
        chatButton.disabled = true;
        
        // Show typing indicator
        showTypingIndicator();
        
        // Process message and get response (simulated AI)
        setTimeout(() => {
            // Hide typing indicator
            hideTypingIndicator();
            
            // Get AI response
            const response = getAiResponse(message);
            
            // Add AI response
            addMessage('ai', response.message, response.options);
            
            // Enable input
            chatInput.disabled = false;
            chatButton.disabled = false;
            chatInput.focus();
        }, 1500);
    });
    
    // Handle option clicks
    chatContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('chat-option')) {
            const message = e.target.textContent;
            
            // Add user message
            addMessage('user', message);
            
            // Disable input while "AI" is "thinking"
            chatInput.disabled = true;
            chatButton.disabled = true;
            
            // Show typing indicator
            showTypingIndicator();
            
            // Process message and get response (simulated AI)
            setTimeout(() => {
                // Hide typing indicator
                hideTypingIndicator();
                
                // Get AI response
                const response = getAiResponse(message);
                
                // Add AI response
                addMessage('ai', response.message, response.options);
                
                // Enable input
                chatInput.disabled = false;
                chatButton.disabled = false;
                chatInput.focus();
            }, 1500);
        }
    });
    
    // Add message to chat
    function addMessage(sender, message, options = []) {
        const messageEl = document.createElement('div');
        messageEl.className = `chat-message ${sender}-message`;
        
        // Message content
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        // Format message with line breaks
        messageContent.innerHTML = message.replace(/\n/g, '<br>');
        
        messageEl.appendChild(messageContent);
        
        // Add options if available
        if (options.length > 0) {
            const optionsContainer = document.createElement('div');
            optionsContainer.className = 'chat-options';
            
            options.forEach(option => {
                const optionEl = document.createElement('button');
                optionEl.className = 'chat-option';
                optionEl.textContent = option;
                optionsContainer.appendChild(optionEl);
            });
            
            messageEl.appendChild(optionsContainer);
        }
        
        // Add timestamp
        const timestamp = document.createElement('div');
        timestamp.className = 'message-timestamp';
        timestamp.textContent = getCurrentTime();
        messageEl.appendChild(timestamp);
        
        // Add message to chat
        chatMessages.appendChild(messageEl);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Show typing indicator
    function showTypingIndicator() {
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'chat-message ai-message typing-indicator';
        typingIndicator.innerHTML = `
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        
        chatMessages.appendChild(typingIndicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Hide typing indicator
    function hideTypingIndicator() {
        const typingIndicator = document.querySelector('.typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    // Get current time
    function getCurrentTime() {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        
        // Add leading zero if needed
        hours = hours < 10 ? '0' + hours : hours;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        
        return `${hours}:${minutes}`;
    }
    
    // Get AI response (simulated)
    function getAiResponse(message) {
        // Convert message to lowercase for easier matching
        const lowerMessage = message.toLowerCase();
        
        // Define response patterns
        const responses = [
            {
                keywords: ['hola', 'buenos días', 'buenas tardes', 'buenas noches', 'saludos'],
                response: {
                    message: '¡Hola! ¿En qué puedo ayudarte hoy con tu entrenamiento o nutrición?',
                    options: [
                        'Necesito un plan de entrenamiento',
                        'Quiero mejorar mi nutrición',
                        'Tengo una lesión',
                        'Sobre suplementación'
                    ]
                }
            },
            {
                keywords: ['perder peso', 'adelgazar', 'bajar de peso', 'quemar grasa'],
                response: {
                    message: 'Para perder peso de forma saludable, te recomiendo:\n\n1. Crear un déficit calórico moderado (300-500 calorías menos al día)\n2. Aumentar la actividad física con cardio y entrenamiento de fuerza\n3. Priorizar alimentos ricos en proteínas y fibra\n4. Mantenerte hidratado\n5. Dormir 7-8 horas diarias\n\n¿Te gustaría un plan más específico?',
                    options: [
                        'Quiero un plan de alimentación',
                        'Necesito rutinas de cardio',
                        'Prefiero entrenamiento HIIT',
                        'Tengo más preguntas'
                    ]
                }
            },
            {
                keywords: ['suplementos', 'proteína', 'creatina', 'pre-entreno', 'vitaminas'],
                response: {
                    message: 'Los suplementos más recomendados según tus objetivos son:\n\n• Proteína de suero: Para recuperación muscular\n• Creatina: Para fuerza y rendimiento\n• Multivitamínico: Para cubrir posibles deficiencias\n• Omega-3: Para salud cardiovascular\n\nRecuerda que los suplementos no sustituyen una buena alimentación. ¿Quieres saber más sobre alguno en particular?',
                    options: [
                        'Proteína whey',
                        'Creatina',
                        'Pre-entrenos',
                        'Quemadores de grasa'
                    ]
                }
            },
            {
                keywords: ['resistencia', 'cardio', 'correr', 'resistencia cardiovascular', 'aguante'],
                response: {
                    message: 'Para mejorar tu resistencia cardiovascular:\n\n1. Entrenamiento progresivo: Aumenta gradualmente la duración e intensidad\n2. Entrenamiento por intervalos: Alterna periodos de alta y baja intensidad\n3. Consistencia: 3-5 sesiones semanales\n4. Variedad: Combina diferentes actividades (correr, nadar, ciclismo)\n5. Nutrición adecuada y buena hidratación\n\n¿Qué tipo de entrenamiento te interesa más?',
                    options: [
                        'Correr',
                        'Ciclismo',
                        'HIIT',
                        'Natación'
                    ]
                }
            },
            {
                keywords: ['masa muscular', 'hipertrofia', 'ganar músculo', 'volumen', 'definir'],
                response: {
                    message: 'Para aumentar masa muscular necesitas:\n\n1. Superávit calórico (300-500 calorías extra al día)\n2. Alta ingesta de proteínas (1.6-2.2g por kg de peso)\n3. Entrenamiento de fuerza progresivo\n4. Descanso adecuado entre entrenamientos\n5. 7-9 horas de sueño para recuperación\n\n¿Quieres un programa específico para hipertrofia?',
                    options: [
                        'Rutina para principiantes',
                        'Rutina avanzada',
                        'Nutrición para volumen',
                        'Suplementos recomendados'
                    ]
                }
            },
            {
                keywords: ['lesión', 'dolor', 'recuperación', 'rehabilitación', 'molestia'],
                response: {
                    message: 'Lamento escuchar sobre tu lesión. Para una recuperación adecuada:\n\n1. Consulta con un profesional médico para un diagnóstico preciso\n2. Sigue el protocolo RICE (Reposo, Hielo, Compresión, Elevación) para lesiones agudas\n3. Realiza ejercicios de rehabilitación recomendados\n4. Regresa gradualmente a la actividad\n\nRecuerda que cada lesión es diferente y requiere atención personalizada.',
                    options: [
                        'Lesión de rodilla',
                        'Dolor de espalda',
                        'Lesión de hombro',
                        'Contactar con un fisioterapeuta'
                    ]
                }
            },
            {
                keywords: ['nutrición', 'dieta', 'alimentación', 'comer', 'comida'],
                response: {
                    message: 'Una buena nutrición es fundamental para tus objetivos fitness:\n\n1. Consume suficientes proteínas (1.6-2.2g/kg de peso)\n2. No elimines ningún macronutriente\n3. Prioriza alimentos no procesados\n4. Mantente hidratado (30-40ml/kg de peso)\n5. Ajusta las calorías según tu objetivo\n\n¿Quieres un plan nutricional específico?',
                    options: [
                        'Plan para perder grasa',
                        'Plan para ganar músculo',
                        'Nutrición pre/post entreno',
                        'Alimentos recomendados'
                    ]
                }
            },
            {
                keywords: ['gracias', 'muchas gracias', 'te agradezco', 'thank you'],
                response: {
                    message: '¡De nada! Estoy aquí para ayudarte con todas tus dudas sobre fitness y nutrición. ¿Hay algo más en lo que pueda asistirte?',
                    options: [
                        'Tengo otra pregunta',
                        'No, gracias'
                    ]
                }
            }
        ];
        
        // Find matching response
        for (const item of responses) {
            if (item.keywords.some(keyword => lowerMessage.includes(keyword))) {
                return item.response;
            }
        }
        
        // Default response if no match found
        return {
            message: 'Gracias por tu pregunta. Como asistente virtual, puedo ayudarte con temas relacionados con fitness, nutrición, entrenamiento y suplementación. ¿Podrías ser más específico sobre lo que necesitas?',
            options: [
                'Planes de entrenamiento',
                'Consejos de nutrición',
                'Suplementación',
                'Recuperación y descanso'
            ]
        };
    }
}