import torch.nn as nn

class NeuralNet(nn.Module):
    def __init__(self, input_size, hidden_size, num_classes):
        super(NeuralNet, self).__init__()
        self.l1 = nn.Linear(input_size, hidden_size) # Membuat layer input ke hidden
        self.l2 = nn.Linear(hidden_size, hidden_size) # Membuat layer hidden ke hidden
        self.l3 = nn.Linear(hidden_size, num_classes) # Membuat layer hidden ke output
        self.relu = nn.ReLU() # Mengaktifkan fungsi aktivasi (ReLU)
        
    def forward(self, x):
        out = self.l1(x) # Mengalikan input dengan weight layer 1
        out = self.relu(out) # Melakukan aktifasi (ReLU)
        out = self.l2(out) # Mengalikan output dari layer 1 dengan weight layer 2
        out = self.relu(out) # Melakukan aktifasi (ReLU)
        out = self.l3(out) # Mengalikan output dari layer 2 dengan weight layer 3
        # Tidak ada aktivasi dan softmax, cross entropy loss akan mengaktifkannya
        return out