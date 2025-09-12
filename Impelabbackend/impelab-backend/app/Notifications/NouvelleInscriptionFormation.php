<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use App\Models\InscriptionFormation;

class NouvelleInscriptionFormation extends Notification
{
    use Queueable;

    protected $inscription;

    public function __construct(InscriptionFormation $inscription)
    {
        $this->inscription = $inscription;
    }

    public function via($notifiable)
    {
        return ['mail'];
    }

    public function toMail($notifiable)
{
    return (new MailMessage)
        ->subject('Inscription #' . $this->inscription->id . ' - ' . $this->inscription->formation->intitule . ' - ' . $this->inscription->dateInscription)
        ->greeting('Bonjour Admin,')
        ->line('Une nouvelle personne s\'est inscrite à une formation.')
        ->line('Nom complet : ' . $this->inscription->nom . ' ' . $this->inscription->prenom)
        ->line('Email : ' . $this->inscription->email)
        ->line('Téléphone : ' . $this->inscription->telephone)
        ->line('Date d\'inscription : ' . $this->inscription->dateInscription)
        ->line('ID Inscription : ' . $this->inscription->id)
        ->line('Formation : ' . $this->inscription->formation->intitule                                                     )
        ->line('ID Formation : ' . $this->inscription->formation->id)
        ->action('Voir les inscriptions', url('/admin/inscriptions'))
        ->line('Merci d\'utiliser Impelab Academy !');
}

}
